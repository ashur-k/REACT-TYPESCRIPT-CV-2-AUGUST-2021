const formatTitle = (title: string) => {
  // Split the title so we can color specific words
  // Example title: "Building a High-Concurrency Asynchronous Endpoint in Django"

  const parts = title.split(/(High-Concurrency|Django)/g);

  return parts.map((part, index) => {
    if (part === "High-Concurrency") {
      return (
        <span key={index} className="title-highlight-red">
          {part}
        </span>
      );
    }

    if (part === "Django") {
      return (
        <span key={index} className="title-highlight-green">
          {part}
        </span>
      );
    }

    return <span key={index}>{part}</span>;
  });
};

export default formatTitle;
