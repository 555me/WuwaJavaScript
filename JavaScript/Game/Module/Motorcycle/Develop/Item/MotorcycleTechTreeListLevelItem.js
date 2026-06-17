"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeListLevelItem = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class MotorcycleTechTreeListLevelItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    Refresh(e, t, r) {
        var i = e.TargetLevel,
            s = e.CurLevel,
            o = this.GetItem(3),
            l = this.GetItem(2),
            u = this.GetText(0),
            c = this.GetText(1),
            r = (o.SetChangeColor(r % 2 != 0, o.changeColor), i < s),
            o = s === i;
        let a = "";
        r ? a = "ece5d8" : o ? a = "fff7b4" : s < i && (a = "adadad"), u.SetColor(UE.Color.FromHex(a)), l
            .SetUIActive(o);
        r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.Title);
        LguiUtil_1.LguiUtil.SetLocalTextNew(u, "MotorBike_CurrentTechTree_TechLevelInfo", i, r), LguiUtil_1
            .LguiUtil.SetLocalTextNew(c, e.Desc)
    }
}
exports.MotorcycleTechTreeListLevelItem = MotorcycleTechTreeListLevelItem;
//# sourceMappingURL=MotorcycleTechTreeListLevelItem.js.map
