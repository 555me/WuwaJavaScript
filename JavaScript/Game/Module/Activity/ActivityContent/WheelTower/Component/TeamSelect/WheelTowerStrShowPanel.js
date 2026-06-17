"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.StrItem = exports.WheelTowerStrShowPanel = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew");
class WheelTowerStrShowPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickConfirm = void 0, this.qUt = void 0, this.ije = () => {
            this.OnClickConfirm?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [4, this.ije]
        ]
    }
    OnStart() {
        this.qUt = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), () =>
            new StrItem, void 0);
        var e = ModelManager_1.ModelManager.WheelTowerModel.GetTowerConfig()
            .DefaultCostEnergy;
        this.GetText(3)
            ?.SetText(e.toString())
    }
    Refresh() {
        const r = ModelManager_1.ModelManager.WheelTowerModel;
        var e = [...r.TmpSelectedRoleMap.values()];
        const i = [];
        e.forEach(e => {
            var t, e = r.TryGetRealRoleId(e);
            r.IsEnhanceRole(e) && (t = r.GetRoleEnhanceDesc(e), e = ConfigManager_1.ConfigManager
                .RoleConfig.GetRoleConfig(e)
                .Name, i.push({
                    RoleName: e,
                    DescList: t
                }))
        });
        e = 0 < i.length;
        this.SetNullState(!e), this.qUt?.RefreshByData(i)
    }
    SetNullState(e) {
        this.GetItem(2)
            ?.SetUIActive(e), this.GetScrollViewWithScrollbar(0)
            ?.RootUIComp.SetUIActive(!e)
    }
}
exports.WheelTowerStrShowPanel = WheelTowerStrShowPanel;
class StrItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    Refresh(t, e, r) {
        var i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.RoleName);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "WheelBattleRoleInfo_StrTips", i);
        let s = "";
        for (let e = 0; e < t.DescList.length; e++) s += t.DescList[e], e < t.DescList.length - 1 && (s +=
        "\n");
        this.GetText(1)
            ?.SetText(s)
    }
}
exports.StrItem = StrItem;
//# sourceMappingURL=WheelTowerStrShowPanel.js.map
