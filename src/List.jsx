export function List(props){

    return (
    
          <ul>
            {props.listItems.map((item) => {
              return <li>{item.name}</li>;
            })}
          </ul>
    

    );

}