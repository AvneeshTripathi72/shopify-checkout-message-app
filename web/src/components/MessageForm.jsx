import React, { useState, useCallback } from 'react';
import {
  FormLayout,
  TextField,
  Button,
  Card,
  Checkbox,
  InlineStack,
  BlockStack,
  Text,
  Box,
  Banner,
} from '@shopify/polaris';


const MessageForm = ({ initialData = {}, onSave, loading = false }) => {
  const [formData, setFormData] = useState({
    title: initialData.title || 'Thank you for your purchase!',
    subtitle: initialData.subtitle || 'We appreciate your business.',
    customContent: initialData.customContent || '',
    isEnabled: initialData.isEnabled !== undefined ? initialData.isEnabled : true,
    backgroundColor: initialData.backgroundColor || '#ffffff',
    textColor: initialData.textColor || '#000000',
  });

  const [errors, setErrors] = useState({});
  
  const [isDirty, setIsDirty] = useState(false);


  const handleChange = useCallback((field) => (value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setIsDirty(true);
    
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    }
  }, [errors]);

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title must be 100 characters or less';
    }

    if (formData.subtitle.length > 500) {
      newErrors.subtitle = 'Subtitle must be 500 characters or less';
    }

    if (formData.customContent.length > 2000) {
      newErrors.customContent = 'Custom content must be 2000 characters or less';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  
  const handleSubmit = useCallback(() => {
    if (validate()) {
      onSave(formData);
      setIsDirty(false);
    }
  }, [formData, onSave]);

  return (
    <BlockStack gap="400">
      <Card>
        <Box padding="400">
          <Checkbox
            label="Enable post-purchase message"
            helpText="When enabled, customers will see your custom message after checkout"
            checked={formData.isEnabled}
            onChange={handleChange('isEnabled')}
          />
        </Box>
      </Card>

      <Card>
        <Box padding="400">
          <BlockStack gap="400">
            <Text variant="headingMd" as="h2">
              Message Content
            </Text>
            
            <FormLayout>
              <TextField
                label="Title"
                value={formData.title}
                onChange={handleChange('title')}
                placeholder="Thank you for your purchase!"
                maxLength={100}
                showCharacterCount
                error={errors.title}
                helpText="Main heading shown to customers"
              />

              <TextField
                label="Subtitle"
                value={formData.subtitle}
                onChange={handleChange('subtitle')}
                placeholder="We appreciate your business."
                maxLength={500}
                showCharacterCount
                multiline={3}
                error={errors.subtitle}
                helpText="Supporting text below the title"
              />

              <TextField
                label="Custom Content (Optional)"
                value={formData.customContent}
                onChange={handleChange('customContent')}
                placeholder="Add any additional message, promotions, or special offers..."
                maxLength={2000}
                showCharacterCount
                multiline={5}
                error={errors.customContent}
                helpText="Additional content to display below the subtitle"
              />
            </FormLayout>
          </BlockStack>
        </Box>
      </Card>

      <Card>
        <Box padding="400">
          <BlockStack gap="400">
            <Text variant="headingMd" as="h2">
              Styling
            </Text>
            
            <InlineStack gap="400" wrap>
              <div className="color-picker-item">
                <Text variant="bodyMd" as="label">
                  Background Color
                </Text>
                <input
                  type="color"
                  className="color-input"
                  value={formData.backgroundColor}
                  onChange={(e) => handleChange('backgroundColor')(e.target.value)}
                />
                <Text variant="bodySm" tone="subdued">
                  {formData.backgroundColor}
                </Text>
              </div>

              <div className="color-picker-item">
                <Text variant="bodyMd" as="label">
                  Text Color
                </Text>
                <input
                  type="color"
                  className="color-input"
                  value={formData.textColor}
                  onChange={(e) => handleChange('textColor')(e.target.value)}
                />
                <Text variant="bodySm" tone="subdued">
                  {formData.textColor}
                </Text>
              </div>
            </InlineStack>
          </BlockStack>
        </Box>
      </Card>

      <Card>
        <Box padding="400">
          <BlockStack gap="400">
            <Text variant="headingMd" as="h2">
              Preview
            </Text>
            
            <div 
              className="preview-content"
              style={{
                backgroundColor: formData.backgroundColor,
                color: formData.textColor,
                padding: '24px',
                borderRadius: '8px',
                border: '1px solid #e1e3e5',
              }}
            >
              <Text variant="headingLg" as="h3" alignment="center">
                {formData.title || 'Your title here'}
              </Text>
              
              <Box paddingBlockStart="200">
                <Text variant="bodyMd" alignment="center">
                  {formData.subtitle || 'Your subtitle here'}
                </Text>
              </Box>
              
              {formData.customContent && (
                <Box paddingBlockStart="400">
                  <Text variant="bodySm" alignment="center">
                    {formData.customContent}
                  </Text>
                </Box>
              )}
            </div>
          </BlockStack>
        </Box>
      </Card>

      {isDirty && (
        <Banner tone="warning">
          You have unsaved changes. Don't forget to save!
        </Banner>
      )}

      <InlineStack align="end">
        <Button
          variant="primary"
          onClick={handleSubmit}
          loading={loading}
          disabled={!isDirty && Object.keys(errors).length === 0}
        >
          Save Message
        </Button>
      </InlineStack>
    </BlockStack>
  );
};

export default MessageForm;
