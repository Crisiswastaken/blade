import { Alert, Box, Heading, Text } from '@razorpay/blade/components';
import type { FallbackProps } from 'react-error-boundary';

export const ErrorFallback = ({ error }: FallbackProps): JSX.Element => {
  const message = error instanceof Error ? error.message : String(error);
  return (
    <Box
      textAlign="center"
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      height="100vh"
      width="100vw"
    >
      <Box display="inline-flex" gap="spacing.4" flexDirection="column" maxWidth="80%" width="500px">
        <Heading as="h1" size="xlarge">
          There is a runtime error
        </Heading>
        <Text size="large">But don't worry, AI can fix it.</Text>
        <Alert
          color="negative"
          isFullWidth
          description={`Runtime Error: ${message}`}
          isDismissible={false}
        />
      </Box>
    </Box>
  );
};
