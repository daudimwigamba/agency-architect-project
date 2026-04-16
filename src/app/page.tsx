import NavigationBar from "./components/NavBar"
import Header from "./components/Header"
import Card from "./components/StatCard"
import ChartSection from "./components/ChartSection"
import TransactionTable from "./components/TransactionTable"
import List from "./components/List"


export default function Home()
{

  const stats = [
  {title: "Total transactions", value: "$1,482,904", change: "+12.4%"},
  {title: "Total volume", value: "$2.4B", change: "+8.2%"},
  {title: "Total Revenue", value: "$14.2M", change: "-2.1%"},
  {title: "Active Partners", value: "84", change: "Stable"}
]


    return (
        <div className="flex min-h-screen bg-gray-100">
          <NavigationBar/>
       
              <main className="flex-1 p-6">
                <Header/>

                  
                  <div className="grid grid-cols-4 gap-4 mb-6">
                    {stats.map((item, index) => (
                        <Card key={index} {...item}/>
                    ))}
                  </div>  
                  
                  <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="col-span-2">
                          <ChartSection/>
                      </div>
                      <List/>
                  </div>  
                  <TransactionTable/>  
              </main>
        </div>
    )
}