"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeListScrollItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
class MotorcycleTechTreeListScrollItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText]
        ]
    }
    Refresh(e, r, t) {
        var i, o = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechConfig(e.TechId),
            e = (o && (this.SetTextureByPath(o.Icon, this.GetTexture(1)), i = MultiTextLang_1
                .configMultiTextLang.GetLocalTextNew(o.Title), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(2), "MotorBike_CurrentTechTree_TechLevelInfo", e.Level, i), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(3), o.DescSimple)), this.GetItem(0));
        e.SetChangeColor(t % 2 != 0, e.changeColor)
    }
}
exports.MotorcycleTechTreeListScrollItem = MotorcycleTechTreeListScrollItem;
//# sourceMappingURL=MotorcycleTechTreeListScrollItem.js.map
