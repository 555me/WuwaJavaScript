"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayResultView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    ActivityManager_1 = require("../../../../ActivityManager"),
    DropCatchGameplayRoleView_1 = require("./DropCatchGameplayRoleView"),
    DropCatchStarItemView_1 = require("./DropCatchStarItemView");
class DropCatchGameplayResultView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.MSr = void 0, this.$be = void 0, this.SKg = void 0, this.MKg = () => {
            this.nIC(), this.MSr?.EndGameplay(), this.CloseMe()
        }, this.EKg = () => {
            var t;
            this.aTC() || ((t = this.MSr.GetGameplayConfig()?.NextGameplayId) ? this.MSr?.StartGameplay(t) : (this.nIC(), this.MSr?.EndGameplay()), this.CloseMe())
        }, this.nIC = () => {
            ActivityManager_1.ActivityManager.GetActivityController(Protocol_1.Aki.Protocol.uks.Proto_DropCatchActivity)?.SetPreferredOpenLevel(this.MSr.GetCurGameplayId())
        }, this.IKg = () => {
            this.aTC() || (this.MSr?.StartGameplay(this.MSr.GetCurGameplayId()), this.CloseMe())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIArtText],
            [4, UE.UIVerticalLayout],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.MKg],
            [7, this.EKg],
            [8, this.IKg]
        ], this.MSr = this.OpenParam
    }
    async OnBeforeStartAsync() {
        await this.TKg()
    }
    OnStart() {
        this.RKg(), this.bKg(), this.LKg(), this.wKg(), this.Svt()
    }
    RKg() {
        var t = this.MSr.GetGameplayConfig();
        t ? LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(0), t.Name) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "获取关卡配置失败", ["Id", this.MSr.GetCurGameplayId()])
    }
    bKg() {
        this.GetArtText(3)?.SetText(this.MSr.GetCurScore().toString())
    }
    LKg() {
        var t = this.MSr.GetGameplayViewModel()?.GetScoreLevels();
        if (t) {
            this.$be = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), () => {
                return new DropCatchStarItemView_1.DropCatchStarItemView
            });
            var i = [];
            for (const e of t) i.push(this.MSr.GetCurScore() >= e);
            this.$be.RefreshByData(i)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "获取关卡配置失败", ["Id", this.MSr.GetCurGameplayId()])
    }
    wKg() {
        this.SKg = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(4), () => {
            return new DropItemListItem
        });
        var t = [],
            i = this.OpenParam.GetDropItemRecord();
        if (i)
            for (var [e, r] of i) t.push({
                Id: e,
                Count: r
            });
        this.SKg.RefreshByData(t, void 0, !0)
    }
    async TKg() {
        var t = {
                RoleId: this.MSr.GetGameplayConfig().RoleId
            },
            i = new DropCatchGameplayRoleView_1.DropCatchGameplayRoleView,
            e = new DropCatchGameplayRoleView_1.DropCatchGameplayRoleView;
        await Promise.all([i.CreateThenShowByActorAsync(this.GetItem(10).GetOwner(), t), e.CreateThenShowByActorAsync(this.GetItem(11).GetOwner(), t)]), i.PlayAnimation("idle_bowl_L"), e.PlayAnimation("idle_bowl_L")
    }
    Svt() {
        var i, e = this.MSr.GetGameplayViewModel()?.GetScoreLevels();
        if (e) {
            let t = !0;
            for (const r of e)
                if (this.MSr.GetCurScore() < r) {
                    t = !1;
                    break
                } t ? (this.GetButton(8)?.RootUIComp.SetUIActive(!1), e = this.MSr.GetGameplayConfig()?.NextGameplayId, i = ActivityManager_1.ActivityManager.GetActivityController(Protocol_1.Aki.Protocol.uks.Proto_DropCatchActivity), this.GetButton(6)?.RootUIComp.SetUIActive(!0), this.GetButton(7)?.RootUIComp.SetUIActive(void 0 !== e && i.CheckLevelUnlock(e))) : (this.GetButton(6)?.RootUIComp.SetUIActive(!0), this.GetButton(8)?.RootUIComp.SetUIActive(!0), this.GetButton(7)?.RootUIComp.SetUIActive(!1))
        } else Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "获取关卡配置失败", ["Id", this.MSr.GetCurGameplayId()])
    }
    aTC() {
        return ActivityManager_1.ActivityManager.GetActivityController(Protocol_1.Aki.Protocol.uks.Proto_DropCatchActivity).CheckIfActivityClose(!0)
    }
}
exports.DropCatchGameplayResultView = DropCatchGameplayResultView;
class DropItemListItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIArtText]
        ]
    }
    Refresh(t, i, e) {
        this.GetArtText(2)?.SetText(t.Count.toString());
        var r = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchDropItemById(t.Id);
        r ? (LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), r.Name), this.TrySetSpriteByPath(r.Icon, this.GetSprite(0), !1)) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "获取掉落物配置失败", ["Id", t.Id])
    }
}
//# sourceMappingURL=DropCatchGameplayResultView.js.map