"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerNewTeamItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    RoleDefine_1 = require("../../../../../RoleUi/RoleDefine"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    WheelTowerTeamItem_1 = require("./WheelTowerTeamItem");
class WheelTowerNewTeamItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.jv1 = 0, this.aXg = 0, this.hXg = 0, this.OnToggleCallback = e => {}, this
            .Mrf = void 0, this.N8e = () => {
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
        this.GetExtendToggle(7)
            .bLockStateOnSelect = !0, this.Mrf = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1),
                this.uyi)
    }
    Refresh(e, i, t) {
        var s, t = (this.jv1 = t) + 1;
        this.aXg = Math.floor(t / 10), this.hXg = Math.floor(t % 10), 0 === this.aXg ? LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(0), "WheelTower_Team_Number", this.aXg, this.hXg) : this.GetText(0)
            ?.SetText(`<color=#ffffff>${this.aXg}${this.hXg}</color>`), this.GetItem(10)
            ?.SetUIActive(void 0 === e), this.GetItem(11)
            ?.SetUIActive(void 0 !== e), this.GetItem(12)
            ?.SetUIActive(void 0 === e), this.GetItem(13)
            ?.SetUIActive(void 0 !== e), this.GetItem(8)
            ?.SetUIActive(void 0 === e), this.GetItem(9)
            ?.SetUIActive(void 0 !== e);
        let r = [];
        e && (t = ModelManager_1.ModelManager.WheelTowerModel.EndlessMode, [t, s] = (this.GetText(4)
                ?.SetUIActive(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4),
                    "WheelTower_BossProgress_Endless", e.Zif.UJ_), ModelManager_1.ModelManager
                .WheelTowerModel.GetBossProgress(this.jv1)), this.GetText(5)
            ?.SetText(`<color=#ffffff>${t}</color>/<color=#a0a0a0>${s}</color>`), t = ConfigManager_1
            .ConfigManager.WheelTowerConfig.GetBuffConfigById(e.$As[0])
            .Icon, this.SetTextureByPath(t, this.GetTexture(3)), this.GetText(6)
            ?.SetText("+" + e.Jdf), r = e.Jif.map(e => new RoleDefine_1.RoleDataWithBranch(e.Q6n, e.ajC)));
        for (var o = ModelManager_1.ModelManager.WheelTowerModel.GetTeamMaxRoleCount(); r.length < o;) r.push(
            new RoleDefine_1.RoleDataWithBranch(0, 0));
        this.Mrf?.RefreshByData(r)
    }
    SetToggleState(e) {
        e = e ? 1 : 0;
        this.GetExtendToggle(7)
            .SetToggleState(e)
    }
    OnSelected(e) {
        this.SetToggleState(!0), this.GetText(0)
            ?.SetText("" + this.aXg + this.hXg)
    }
    OnDeselected(e) {
        this.SetToggleState(!1), 0 === this.aXg ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0),
                "WheelTower_Team_Number", this.aXg, this.hXg) : this.GetText(0)
            ?.SetText(`<color=#ffffff>${this.aXg}${this.hXg}</color>`)
    }
}
exports.WheelTowerNewTeamItem = WheelTowerNewTeamItem;
//# sourceMappingURL=WheelTowerNewTeamItem.js.map
