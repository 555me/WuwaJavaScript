"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksRoleRequireItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class DrinksRoleRequireItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UIText],
            [4, UE.UISprite]
        ]
    }
    Refresh(i, e, r) {
        if (this.GetSprite(2)
            ?.SetUIActive(i.Completed), this.GetSprite(4)
            ?.SetUIActive(0 === i.Type), this.GetText(3)
            .SetChangeColor(i.Completed, this.GetText(3)
                .changeColor), 0 === i.Type && i.FlavorRangeId) {
            var t = ConfigManager_1.ConfigManager.DrinksConfig.GetFlavorRange(i.FlavorRangeId),
                s = ConfigManager_1.ConfigManager.DrinksConfig.GetFlavorType(t.FlavorTypeRef),
                a = t.FlavorValues[0],
                o = t.FlavorValues[1];
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t.Desc, s.IconRichTxt, a, o)
        } else {
            var n = ConfigManager_1.ConfigManager.DrinksConfig.GetRequireList(i.RequireId);
            let e = "";
            switch (i.Type) {
                case 1:
                    e = n.DrinkNeedKey;
                    break;
                case 2:
                    e = n.BatchingNeedKey;
                    break;
                case 3:
                    e = n.OrnamentNeedKey;
                    break;
                default:
                    e = ""
            }
            void LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e)
        }
    }
}
exports.DrinksRoleRequireItem = DrinksRoleRequireItem;
//# sourceMappingURL=DrinksRoleRequireItem.js.map
