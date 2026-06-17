"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleHonamiStoryRoleItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer"),
    BattleHonamiStoryRoleSuitItem_1 = require("./BattleHonamiStoryRoleSuitItem"),
    ModelManager_1 = require("../../../../Manager/ModelManager");
class BattleHonamiStoryRoleItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.kqm = [], this.$pt = void 0, this.Vjm = void 0, this.jjm = void 0, this.Hjm =
            void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UISprite],
            [7, UE.UINiagara]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        for (const t of [1, 2, 3]) e.push(this.JYd(t));
        await Promise.all(e)
    }
    async JYd(e) {
        var t = new BattleHonamiStoryRoleSuitItem_1.BattleHonamiStoryRoleSuitItem;
        return this.kqm.push(t), t.CreateThenShowByActorAsync(this.GetItem(e)
            .GetOwner())
    }
    OnStart() {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.GetUiNiagara(7)
            .SetUIActive(!1)
    }
    OnBeforeShow() {
        this.$pt?.PlaySequencePurely("Start")
    }
    async OnHideAsyncImplementImplement() {
        this.$pt?.StopPrevSequence(!1, !0), await this.$pt?.PlaySequenceAsync("Close", new CustomPromise_1
            .CustomPromise), this.jjm && (this.jjm.Remove(), this.jjm = void 0, this.GetUiNiagara(7)
            .SetUIActive(!1))
    }
    OnAfterHide() {
        this.Hjm?.()
    }
    OnBeforeDestroy() {
        this.Hjm = void 0, this.$pt?.Clear(), this.$pt = void 0, this.Vjm?.Remove(), this.Vjm = void 0
    }
    RegisterOnAfterHide(e) {
        this.Hjm = e
    }
    ShowRoleItem(e, t) {
        var i = e.RoleId,
            s = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i);
        if (s) {
            this.SetActive(!0);
            var o = this.GetTexture(0),
                r = (o.SetUIActive(!1), ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataByRoleId(i)),
                r = (void 0 !== r ? r.GetRoleSkinConfig() : s)
                .RoleHeadIconLarge,
                a = (this.SetRoleIconByRoleIdOrSkinId(r, o, i, s.SkinId, () => {
                    this.GetTexture(0)
                        ?.SetUIActive(!0)
                }), e.BuffActive && (this.GetUiNiagara(7)
                    .SetUIActive(!0), this.jjm = TimerSystem_1.GameplayTimerSystem.Delay(() => {
                        this.jjm = void 0, this.GetUiNiagara(7)
                            .SetUIActive(!1)
                    }, 1e3)), e.SuitIdList),
                h = e.SuitDataList,
                r = void 0 === a || void 0 === h;
            if (this.GetSprite(4)
                .SetUIActive(r), this.GetItem(5)
                .SetUIActive(!r), !r) {
                var n = e.ItemSubType,
                    m = this.kqm.length,
                    l = Math.min(a.length, m);
                let t = void 0;
                for (let e = 0; e < l; e++) {
                    var d = a[e],
                        u = h[e],
                        d = ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponSuitData(d)
                        .WeaponPluginType,
                        v = this.kqm[e];
                    v.Refresh(u, d), v.SetUiActive(!0), u.IsActive && n === d && (t = v)
                }
                t?.PlayBurst();
                for (let e = l; e < m; e++) this.kqm[e].SetUiActive(!1)
            }
            this.P$m(t)
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("HonamiStory", 48, "拾取提示角色配置不存在", ["RoleId", i]), this
            .Hjm?.()
    }
    P$m(e) {
        this.Vjm = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.Vjm = void 0, this.IsHideOrHiding || this.SetActive(!1)
        }, e)
    }
    HideRoleItem() {
        this.Vjm?.Remove(), this.Vjm = void 0, this.IsHideOrHiding || this.SetActive(!1)
    }
}
exports.BattleHonamiStoryRoleItem = BattleHonamiStoryRoleItem;
//# sourceMappingURL=BattleHonamiStoryRoleItem.js.map
