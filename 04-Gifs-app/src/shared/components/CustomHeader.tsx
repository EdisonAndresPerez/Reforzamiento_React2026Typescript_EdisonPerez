

interface CustomHeaderProps {
    title: string,
    description: string,
    warning : string
}


const CustomHeader = ({ title, description, warning} : CustomHeaderProps) => {
    return (
        <div className="content-center">
        <h1>{title}</h1>
        <p>{description}</p>
        <span>{warning}</span>
      </div>
    );
}

export default CustomHeader;
