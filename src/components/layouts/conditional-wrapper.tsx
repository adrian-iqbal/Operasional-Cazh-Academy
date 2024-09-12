type ConditionalWrapperProps = {
  children: React.ReactNode;
  condition: boolean;
  wrapper: (children: React.ReactNode) => JSX.Element;
};
const ConditionalWrapper: React.FC<ConditionalWrapperProps> = ({
  condition,
  wrapper,
  children,
}) => (condition ? wrapper(children) : children);

export default ConditionalWrapper;
