import { useState } from 'react';
import {
  Form,
  Host,
  Section,
  Text,
  TextField,
  useNativeState,
} from '@expo/ui/swift-ui';
import { foregroundStyle } from '@expo/ui/swift-ui/modifiers';

const App = (): React.JSX.Element => {
  const nameState = useNativeState('');
  const [name, setName] = useState('');

  return (
    <Host style={{ flex: 1 }}>
      <Form>
        <Section
          footer={
            name.length === 0 ? (
              <Text modifiers={[foregroundStyle('red')]}>Required</Text>
            ) : undefined
          }
        >
          <TextField
            text={nameState}
            placeholder="Type something"
            onTextChange={setName}
          />
        </Section>
      </Form>
    </Host>
  );
};

export default App;
