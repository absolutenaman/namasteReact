import React, { useEffect ,useState} from 'react'

const useRestraunt=(userId)=> {
  const [resData, setResData] = useState(null);
  useEffect(() => {
    if (!userId) return;
    const controller = new AbortController();
    const fetchResData = async () => {
      try {
        const response = await fetch(
          `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=21.99740&lng=79.00110&restaurantId=${userId}&catalog_qa=undefined&submitAction=ENTER`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("API FAILURE WHILE FETCHING RESTAURANT DATA");
        }

        const data = await response.json();
        setResData(data?.data?.cards || []);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error.message);
        }
      }
    };
    fetchResData();
    return () => controller.abort(); 

  }, [userId]);

  return resData;
}

export default useRestraunt