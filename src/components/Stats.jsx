const Stats = ({ items }) => {
  const numItems = items.length;
  const packedItems = items.filter((item) => item.packed).length;
  const percenantage = Math.round((packedItems / numItems) * 100);

  if (!numItems)
    return (
      <footer className="stats">
        <em>Start Adding Some Items To Your Packing List🚀</em>
      </footer>
    );

  return (
    <footer className="stats">
      {percenantage === 100 ? (
        <em>You Got Everything Ready To Go✈</em>
      ) : (
        <em>
          💼 You have {numItems} items in your list, and you've already packed{" "}
          {packedItems} ({percenantage}%)
        </em>
      )}
    </footer>
  );
};

export default Stats;
