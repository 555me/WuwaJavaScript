"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerBossAttrItem = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    WheelTowerBossTagItem_1 = require("./WheelTowerBossTagItem");
class WheelTowerBossAttrItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ESc = void 0, this.ySc = () => new WheelTowerBossTagItem_1
            .WheelTowerBossTagItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.ESc = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.ySc, this.GetItem(3)
            .GetOwner())
    }
    Refresh(e) {
        var t = e.AttrName,
            i = e.AttrLevel,
            r = e.ElementId,
            e = e.TagIdList,
            t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t) ?? "",
            i = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "WheelTower_BossAttr_Level", i, t),
                ConfigManager_1.ConfigManager.CommonConfig.GetElementConfig(r));
        i && this.SetTextureByPath(i.Icon, this.GetTexture(0)), this.ESc.RefreshByData(e)
    }
}
exports.WheelTowerBossAttrItem = WheelTowerBossAttrItem;
//# sourceMappingURL=WheelTowerBossAttrItem.js.map
