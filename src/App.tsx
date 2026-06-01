
import './App.css'

function Header() {
    let message:string = "欢迎来到汽车之家";
    return(
        <div className="myHdiv">{message}</div>
    )
}

function Header2() {
    return(
        <div className="myHDiv">
            <div className="mydiv11">首页|</div>
            <div className="mydiv11">首页|</div>
            <div className="mydiv11">首页|</div>
            <div className="mydiv11">首页</div>
        </div>
    )
}

function App() {

    return (
           <div className="mydiv1">
            <Header />
            <Header2/>
                <div className="mydiv2">
                    <ul className="myul">
                        <li className="myli">
                            <img src="https://img95.699pic.com/photo/50115/6108.jpg_wh860.jpg" alt="汽车" width="190" height="127.5" />
                        </li>
                        <li className="myli">
                            <img src="https://img95.699pic.com/photo/50115/6123.jpg_wh860.jpg" alt="汽车" width="190" height="127.5" />
                        </li>
                        <li className="myli">
                            <img src="https://bpic.588ku.com/back_origin_min_pic/23/04/23/8425335193d93e92fe1ef8520e764a8b.jpg!/fw/750/quality/99/unsharp/true/compress/true" height="127.5" width="190" />
                        </li>
                        <li className="myli">
                            <img src="https://imgs.699pic.com/images/601/778/065.jpg!detail.v1" width="190" height="127.5" />
                        </li>
                        <li className="myli">
                            <img src="https://img95.699pic.com/photo/60068/6476.jpg_wh860.jpg" width="190" height="127.5" />
                        </li>
                        <li className="myli">
                            <img src="https://img95.699pic.com/photo/50115/6106.jpg_wh300.jpg!/fh/300/quality/90" width="190" height="127.5"/>
                        </li>
                        <li className="myli">
                            <img src="https://img95.699pic.com/photo/60052/3131.jpg_wh860.jpg" alt="汽车" width="190" height="127.5" />
                        </li>
                        <li className="myli">
                            <img src="https://img95.699pic.com/photo/60035/1352.jpg_wh860.jpg" alt="汽车" width="190" height="127.5" />                        </li>
                        <li className="myli">
                            <img src="https://ts1.tc.mm.bing.net/th/id/R-C.fca6b126589272eab9a94790d5083077?rik=dRopttRuahYR6A&riu=http%3a%2f%2fseopic.699pic.com%2fphoto%2f50104%2f2319.jpg_wh1200.jpg&ehk=yJXVfLCfOkzPDg70OW6wR17MZtXRoPw3HVlgPCSWi0g%3d&risl=&pid=ImgRaw&r=0" alt="汽车" width="190" height="127.5" />
                        </li>
                        <li className="myli">
                            <img src="https://ts1.tc.mm.bing.net/th/id/R-C.63b82ad4c9e485e6b8e4b2455ea802a0?rik=fzfW4ygg1y1oDA&riu=http%3a%2f%2fimg95.699pic.com%2fphoto%2f40244%2f4020.jpg_wh300.jpg&ehk=DtlDsFdKVPTJP7fk3u9lRzmuCPlC3anwum5MpwDl1kI%3d&risl=&pid=ImgRaw&r=0" alt="汽车" width="190" height="127.5" />
                        </li>
                        <li className="myli">
                            <img src="https://cdn.svipaigc.com/bizi/2024/02/5k-%E5%AE%BE%E5%88%A9-Bentley-Bentayga-EWB-Azure-%E6%99%9A%E4%B8%8A-%E5%9F%8E%E5%B8%82-%E5%A4%9C%E6%99%AF-%E6%B1%BD%E8%BD%A6%E5%A3%81%E7%BA%B8-scaled.jpg" alt="汽车" width="190" height="127.5" />
                        </li>
                        <li className="myli">
                            <img src="https://cdn.svipaigc.com/bizi/2024/02/004852-17062013327704.jpg" alt="汽车" width="190" height="127.5" />
                        </li>
                        <li className="myli">
                            <img src="https://cdn.svipaigc.com/bizi/2024/02/005022-1706201422268b.jpg" alt="汽车" width="190" height="127.5" />
                        </li>
                       <li className="myli">
                            <img src="https://img95.699pic.com/photo/60063/0814.jpg_wh860.jpg" alt="汽车" width="190" height="127.5" />
                        </li>
                        <li className="myli">
                            <img src="https://cdn.svipaigc.com/bizi/2025/09/20250921180652-68d03ebc7f0cc.jpg" alt="汽车" width="190" height="127.5" />
                        </li>
                        <li className="myli">
                            <img src="https://cdn.svipaigc.com/bizi/2024/01/003905-1669826345bb8b.jpg" alt="汽车" width="190" height="127.5" />
                        </li>
                        <li className="myli">
                            <img src="https://cdn.svipaigc.com/bizi/2024/01/002559-16868463595848.jpg" alt="汽车" width="190" height="127.5" />
                        </li>
                        <li className="myli">
                            <img src="https://imgs.699pic.com/images/402/444/020.jpg!list1x.v2" alt="汽车" width="190" height="127.5" />
                        </li>
                    </ul>
                </div>
           </div>
    )
};

export default App;