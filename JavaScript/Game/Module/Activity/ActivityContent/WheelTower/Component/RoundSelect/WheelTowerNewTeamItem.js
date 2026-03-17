"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerNewTeamItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    WheelTowerTeamItem_1 = require("./WheelTowerTeamItem");
class WheelTowerNewTeamItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.jv1 = 0, this.MQg = 0, this.EQg = 0, this.OnToggleCallback = e => {}, this.Mrf = void 0, this.N8e = () => {
            this.OnToggleCallback?.(this.jv1)
        }, this.uyi = () => {
            var e = new WheelTowerTeamItem_1.RoleItem;
            return e.IsOnlyShowIcon = !0, e.CanClick = !1, e
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIExtendToggle],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem]
        ], this.BtnBindInfo = [
            [7, this.N8e]
        ]
    }
    OnStart() {
        this.GetExtendToggle(7).bLockStateOnSelect = !0, this.Mrf = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), this.uyi)
    }
    Refresh(e, t, i) {
        var s, i = (this.jv1 = i) + 1;
        this.MQg = Math.floor(i / 10), this.EQg = Math.floor(i % 10), 0 === this.MQg ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "WheelTower_Team_Number", this.MQg, this.EQg) : this.GetText(0)?.SetText(`<color=#ffffff>${this.MQg}${this.EQg}</color>`), this.GetItem(10)?.SetUIActive(void 0 === e), this.GetItem(11)?.SetUIActive(void 0 !== e), this.GetItem(12)?.SetUIActive(void 0 === e), this.GetItem(13)?.SetUIActive(void 0 !== e), this.GetItem(8)?.SetUIActive(void 0 === e), this.GetItem(9)?.SetUIActive(void 0 !== e);
        let r = [];
        e && (i = ModelManager_1.ModelManager.WheelTowerModel.EndlessMode, [i, s] = (this.GetText(4)?.SetUIActive(i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "WheelTower_BossProgress_Endless", e.Zif.UJ_), ModelManager_1.ModelManager.WheelTowerModel.GetBossProgress(this.jv1)), this.GetText(5)?.SetText(`<color=#ffffff>${i}</color>/<color=#a0a0a0>${s}</color>`), i = ConfigManager_1.ConfigManager.WheelTowerConfig.GetBuffConfigById(e.$As[0]).Icon, this.SetTextureByPath(i, this.GetTexture(3)), this.GetText(6)?.SetText("+" + e.Jdf), r = e.Jif.map(e => e.Q6n));
        for (var h = ModelManager_1.ModelManager.WheelTowerModel.GetTeamMaxRoleCount(); r.length < h;) r.push(0);
        this.Mrf?.RefreshByData(r)
    }
    SetToggleState(e) {
        e = e ? 1 : 0;
        this.GetExtendToggle(7).SetToggleState(e)
    }
    OnSelected(e) {
        this.SetToggleState(!0), this.GetText(0)?.SetText("" + this.MQg + this.EQg)
    }
    OnDeselected(e) {
        this.SetToggleState(!1), 0 === this.MQg ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "WheelTower_Team_Number", this.MQg, this.EQg) : this.GetText(0)?.SetText(`<color=#ffffff>${this.MQg}${this.EQg}</color>`)
    }
}
exports.WheelTowerNewTeamItem = WheelTowerNewTeamItem;
//# sourceMappingURL=WheelTowerNewTeamItem.js.map