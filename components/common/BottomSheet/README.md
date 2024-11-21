# ActionSheet Component

The `ActionSheet` component is a reusable bottom sheet modal built using the `@gorhom/bottom-sheet` library. It provides a flexible and customizable way to display a modal bottom sheet with a backdrop, allowing for smooth interactions and transitions. This component is wrapped within a `BottomSheetModalProvider` and is fully configurable with custom content.

## Features

- **Backdrop Support**: Includes a customizable backdrop for enhanced UX.
- **Snap Points**: Allows setting up snap points to control the height of the modal.
- **Pan to Close**: Users can close the modal by swiping down.
- **Callback on Change**: Captures changes in modal state.

## Props

| Prop                  | Type                                 | Description                                                            |
| --------------------- | ------------------------------------ | ---------------------------------------------------------------------- |
| `children`            | `React.ReactNode`                    | Content to display inside the action sheet.                            |
| `contentClassName`    | `string`                             | (Optional) Additional class names to style the content.                |
| `BottomSheetModalRef` | `RefObject<BottomSheetModalMethods>` | Ref to control the `BottomSheetModal` instance.                        |
| `handleSheetChanges`  | `(index: number) => void`            | Callback function that triggers when the bottom sheet’s state changes. |

## Usage

### Example Usage

Here’s how to integrate the `ActionSheet` component into a screen:

1. **Create a Reference**: Use `useRef` to create a reference for controlling the modal.
2. **Define Open Function**: Use the `present()` method to open the modal.
3. **Include Content**: Pass any content as children to `ActionSheet`.

### Code Example

```
import React, { useCallback, useRef } from "react";
import { Button, Text, View } from "react-native";
import ActionSheet from "@/components/common/BottomSheet/ActionSheet";
import { BottomSheetModal, BottomSheetModalMethods } from "@gorhom/bottom-sheet";

const ScreenRoute = () => {
  // Reference for controlling the BottomSheetModal
  const BottomSheetModalRef = useRef<BottomSheetModalMethods>(null);

  // Function to handle sheet change events
  const handleSheetChanges = useCallback((index: number) => {
    console.log("Bottom sheet index changed:", index);
  }, []);

  // Function to open the ActionSheet
  const openActionSheet = () => {
    BottomSheetModalRef.current?.present();
  };

  return (
    <View style={{ flex: 1 }}>
      <Button title="Open Action Sheet" onPress={openActionSheet} />

      <ActionSheet
        BottomSheetModalRef={BottomSheetModalRef}
        handleSheetChanges={handleSheetChanges}
      >
        <Text>
          Content
        </Text>
      </ActionSheet>
    </View>
  );
};

export default ScreenRoute;
```

### Explanation

1. **Button**: When pressed, the button triggers `openActionSheet`, which opens the bottom sheet modal.
2. **ActionSheet**: The `BottomSheetModalRef` and `handleSheetChanges` are passed to control and monitor the modal. `children` are displayed within the modal.
3. **Styling**: Use inline styles or classes (if supported) for custom styling of content inside `ActionSheet`.

## Customization

The `ActionSheet` component can be customized using props or by adding more snap points, animations, or custom backdrops by editing the component directly. The `contentClassName` prop allows adding classes to the sheet content for easy styling.

## Troubleshooting

- **Modal Not Opening**: Ensure `present()` is called on a valid `BottomSheetModalRef`.
- **Gesture Issues**: Make sure `react-native-gesture-handler` is correctly set up in your project, especially for Expo or React Native CLI apps.

### Feel Free To Check the [Official Documentation](https://gorhom.dev/react-native-bottom-sheet/)
