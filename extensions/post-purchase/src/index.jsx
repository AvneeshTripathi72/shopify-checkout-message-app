

import {
  extend,
  render,
  useExtensionInput,
  BlockStack,
  TextBlock,
  Heading,
  View,
  Button,
  CalloutBanner,
  TextContainer,
  Layout,
  Image,
} from '@shopify/post-purchase-ui-extensions-react';


extend('Checkout::PostPurchase::ShouldRender', async ({ storage, inputData }) => {
  const shopDomain = inputData.shop.domain;
  
  try {
    const response = await fetch(
      `https://your-app-url.ngrok.io/api/shop/message?shop=${shopDomain}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      console.error('Failed to fetch message');
      return { render: false };
    }

    const data = await response.json();
    
    if (!data.success || !data.data?.isEnabled) {
      return { render: false };
    }

    await storage.update({
      messageData: data.data,
      orderData: {
        orderId: inputData.initialPurchase.referenceId,
        totalPrice: inputData.initialPurchase.totalPriceSet.presentmentMoney.amount,
        currency: inputData.initialPurchase.totalPriceSet.presentmentMoney.currencyCode,
      },
    });

    return { render: true };
  } catch (error) {
    console.error('Error in ShouldRender:', error);
    return { render: false };
  }
});


render('Checkout::PostPurchase::Render', () => <PostPurchaseMessage />);


function PostPurchaseMessage() {
  const { storage, done, inputData } = useExtensionInput();
  
  const messageData = storage.initialData?.messageData || {
    title: 'Thank you for your purchase!',
    subtitle: 'We appreciate your business.',
    customContent: '',
    backgroundColor: '#ffffff',
    textColor: '#000000',
  };

  const orderData = storage.initialData?.orderData || {};

  
  const handleContinue = () => {
    done();
  };


  const formatPrice = (amount, currency) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD',
    }).format(amount);
  };

  return (
    <BlockStack spacing="loose">
      <CalloutBanner title="Order Confirmed!">
        <TextBlock>
          Order #{orderData.orderId || 'N/A'} • 
          Total: {formatPrice(orderData.totalPrice, orderData.currency)}
        </TextBlock>
      </CalloutBanner>

      <View
        padding="loose"
        cornerRadius="base"
        border="base"
        background="surfacePrimary"
      >
        <Layout
          maxInlineSize={0.95}
          media={[
            { viewportSize: 'small', sizes: [1, 0, 1] },
            { viewportSize: 'medium', sizes: [1, 0, 1] },
            { viewportSize: 'large', sizes: [1, 0, 1] },
          ]}
        >
          <BlockStack spacing="tight" alignment="center">
            <Heading level={1}>
              {messageData.title}
            </Heading>

            <TextContainer alignment="center">
              <TextBlock size="medium" appearance="subdued">
                {messageData.subtitle}
              </TextBlock>
            </TextContainer>

            {messageData.customContent && (
              <View padding="base">
                <TextContainer alignment="center">
                  <TextBlock size="small">
                    {messageData.customContent}
                  </TextBlock>
                </TextContainer>
              </View>
            )}

            <View padding="tight" />

            <Button onPress={handleContinue}>
              Continue Shopping
            </Button>
          </BlockStack>
        </Layout>
      </View>

      <TextContainer alignment="center">
        <TextBlock size="small" appearance="subdued">
          A confirmation email has been sent to your email address.
        </TextBlock>
      </TextContainer>
    </BlockStack>
  );
}

export default PostPurchaseMessage;
