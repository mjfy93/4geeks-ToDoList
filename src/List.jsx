

export function List(props){

function erase(itemToDelete){
  
  for (let item of listItems){
    if (item === itemToDelete){
      console.log(itemToDelete);
      
    }
    
  }
  
}
    return (
    
          <ul>
            {props.listItems.map((item) => {
              return (
                <div>
                  <li>
                    {item.name}
                    <button onClick={() => erase(item.name)}>
                          Borrar
                    </button>
                  </li>
                </div>
              );

            })}
          </ul>
    

    );

}