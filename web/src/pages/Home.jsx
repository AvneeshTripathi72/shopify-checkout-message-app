import React, { useState, useEffect, useCallback } from 'react';
import {
  Page,
  Layout,
  Card,
  Text,
  BlockStack,
  Banner,
  Spinner,
  Box,
  InlineStack,
  Badge,
  TextField,
  Button,
} from '@shopify/polaris';
import MessageForm from '../components/MessageForm';
import { getMessage, saveMessage } from '../services/api';


const Home = () => {
  const [messageData, setMessageData] = useState({
    title: 'Thank you for your purchase!',
    subtitle: 'We appreciate your business.',
    customContent: '',
    isEnabled: true,
    backgroundColor: '#ffffff',
    textColor: '#000000',
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [shopDomain, setShopDomain] = useState('');
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const shop = urlParams.get('shop');
    if (shop) {
      setShopDomain(shop);
      setIsConnected(true);
      fetchMessageData(shop);
    }
  }, []);


  const fetchMessageData = async (shop) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await getMessage(shop);
      
      if (response.success) {
        setMessageData(response.data);
      }
    } catch (err) {
      console.error('Error fetching message:', err);
    
    } finally {
      setLoading(false);
    }
  };


  const handleConnect = () => {
    if (shopDomain) {
      setIsConnected(true);
      fetchMessageData(shopDomain);
      const url = new URL(window.location.href);
      url.searchParams.set('shop', shopDomain);
      window.history.replaceState({}, '', url.toString());
    }
  };


  const handleSave = useCallback(async (formData) => {
    try {
      setSaving(true);
      setError(null);
      setSuccessMessage(null);

      const response = await saveMessage(formData, shopDomain);

      if (response.success) {
        setMessageData(response.data);
        setSuccessMessage('Post-purchase message saved successfully!');
        
        setTimeout(() => {
          setSuccessMessage(null);
        }, 3000);
      } else {
        setError(response.error || 'Failed to save message');
      }
    } catch (err) {
      console.error('Error saving message:', err);
      setError('Failed to save message. Please try again.');
    } finally {
      setSaving(false);
    }
  }, [shopDomain]);

  const dismissError = useCallback(() => {
    setError(null);
  }, []);

  const dismissSuccess = useCallback(() => {
    setSuccessMessage(null);
  }, []);

  if (!isConnected) {
    return (
      <Page title="Post-Purchase Message">
        <Layout>
          <Layout.Section>
            <Card>
              <Box padding="400">
                <BlockStack gap="400">
                  <Text variant="headingMd" as="h2">
                    Welcome to Post-Purchase Message App
                  </Text>
                  <Text variant="bodyMd" tone="subdued">
                    Enter your Shopify store domain to get started, or install this app from your Shopify Admin.
                  </Text>
                  <TextField
                    label="Shop Domain"
                    value={shopDomain}
                    onChange={(value) => setShopDomain(value)}
                    placeholder="your-store.myshopify.com"
                    helpText="Enter your .myshopify.com domain"
                  />
                  <Button variant="primary" onClick={handleConnect}>
                    Connect
                  </Button>
                </BlockStack>
              </Box>
            </Card>
          </Layout.Section>

          <Layout.Section>
            <Banner tone="info">
              <p>
                This is a demo mode. In production, this app would be installed 
                via the Shopify App Store and would automatically detect your store.
              </p>
            </Banner>
          </Layout.Section>
        </Layout>
      </Page>
    );
  }

  if (loading) {
    return (
      <Page>
        <Box padding="800">
          <InlineStack align="center" blockAlign="center">
            <Spinner size="large" />
            <Text variant="bodyMd">Loading...</Text>
          </InlineStack>
        </Box>
      </Page>
    );
  }

  return (
    <Page
      title="Post-Purchase Message"
      subtitle={`Connected to: ${shopDomain}`}
      primaryAction={{
        content: 'Documentation',
        url: 'https://shopify.dev/docs/apps/checkout/post-purchase',
        external: true,
      }}
    >
      <Layout>
        {error && (
          <Layout.Section>
            <Banner
              title="Error"
              tone="critical"
              onDismiss={dismissError}
            >
              <p>{error}</p>
            </Banner>
          </Layout.Section>
        )}

        {successMessage && (
          <Layout.Section>
            <Banner
              title="Success"
              tone="success"
              onDismiss={dismissSuccess}
            >
              <p>{successMessage}</p>
            </Banner>
          </Layout.Section>
        )}

        <Layout.Section>
          <MessageForm
            initialData={messageData}
            onSave={handleSave}
            loading={saving}
          />
        </Layout.Section>

        <Layout.Section variant="oneThird">
          <BlockStack gap="400">
            <Card>
              <Box padding="400">
                <BlockStack gap="300">
                  <Text variant="headingMd" as="h2">
                    Status
                  </Text>
                  <InlineStack gap="200" align="start">
                    <Badge
                      tone={messageData?.isEnabled ? 'success' : 'attention'}
                    >
                      {messageData?.isEnabled ? 'Active' : 'Disabled'}
                    </Badge>
                  </InlineStack>
                </BlockStack>
              </Box>
            </Card>

            <Card>
              <Box padding="400">
                <BlockStack gap="300">
                  <Text variant="headingMd" as="h2">
                    How it works
                  </Text>
                  <BlockStack gap="200">
                    <Text variant="bodyMd">
                      1. Enable the post-purchase message
                    </Text>
                    <Text variant="bodyMd">
                      2. Customize your title and subtitle
                    </Text>
                    <Text variant="bodyMd">
                      3. Save your changes
                    </Text>
                    <Text variant="bodyMd">
                      4. Customers will see your message after checkout!
                    </Text>
                  </BlockStack>
                </BlockStack>
              </Box>
            </Card>

            <Card>
              <Box padding="400">
                <BlockStack gap="300">
                  <Text variant="headingMd" as="h2">
                    Tips
                  </Text>
                  <BlockStack gap="200">
                    <Text variant="bodyMd" tone="subdued">
                      • Keep your message short and friendly
                    </Text>
                    <Text variant="bodyMd" tone="subdued">
                      • Use colors that match your brand
                    </Text>
                    <Text variant="bodyMd" tone="subdued">
                      • Consider adding special offers or promotions
                    </Text>
                    <Text variant="bodyMd" tone="subdued">
                      • Test on mobile devices too
                    </Text>
                  </BlockStack>
                </BlockStack>
              </Box>
            </Card>
          </BlockStack>
        </Layout.Section>
      </Layout>
    </Page>
  );
};

export default Home;
