export interface Props {
  title: string;
  description: string;
}

export const CustomHeader = ({ title, description }: Props) => {
  return (
    <div className="app-header">
      <h1>{title}</h1>
      <h3>{description}</h3>
    </div>
  );
};
