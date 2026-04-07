"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchRoleDetailView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    DropCatchActivityController_1 = require("./DropCatchActivityController"),
    DropCatchGameplayRoleView_1 = require("./Gameplay/Views/DropCatchGameplayRoleView"),
    DropCatchRoleInfoItem_1 = require("./Item/DropCatchRoleInfoItem"),
    DropCatchRoleItem_1 = require("./Item/DropCatchRoleItem"),
    ROME_ICON_PATH = "/Game/Aki/UI/UIResources/Common/Atlas/Num/Roman/RomanB/SP_RomanA0{0}.SP_RomanA0{1}";
class DropCatchRoleDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.tFe = void 0, this.btC = void 0, this.xBC = void 0, this.Xva = void 0, this.$pt = void 0, this.cxC = 0, this.CQg = void 0, this.t8C = !1, this.nFe = () => {
            var t = new DropCatchRoleItem_1.DropCatchRoleItem;
            return t.SetClickCallback(this.T81), t
        }, this.AtC = () => {
            return new DropCatchRoleInfoItem_1.DropCatchRoleInfoItem
        }, this.T81 = (t, e) => {
            this.cxC = t, this.tFe.SelectGridProxy(e), this.DtC(), this.$pt.PlayLevelSequenceByName("Switch")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIGridLayout],
            [2, UE.UIExtendToggle],
            [3, UE.UISprite],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIVerticalLayout],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UITexture],
            [12, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.CQg = new DropCatchGameplayRoleView_1.DropCatchGameplayRoleView, await this.CQg.CreateThenShowByActorAsync(this.GetItem(9).GetOwner()), this.Xva = this.GetGridLayout(1).GetOwner().GetComponentByClass(UE.UIInturnAnimController.StaticClass()), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.tFe = new GenericLayout_1.GenericLayout(this.GetGridLayout(1), this.nFe), this.btC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(6), this.AtC)
    }
    OnBeforeShow() {
        const e = this.OpenParam;
        var t = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchRoleBookAll();
        this.cxC = t?.find(t => t.RoleId === e?.OpenRoleConfigId)?.Id ?? 0, this.UtC(), this.DtC()
    }
    OnBeforeHide() {
        this.BBC()
    }
    dxC() {
        return ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchRoleBookById(this.cxC)
    }
    mxC() {
        var t = this.dxC();
        if (t) return ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchRoleById(t?.RoleId)
    }
    UtC() {
        var i = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchRoleBookAll(),
            r = [];
        let o = 0;
        if (i) {
            var a = ModelManager_1.ModelManager.ActivityModel.GetActivityById(DropCatchActivityController_1.DropCatchActivityController.ActivityId);
            for (let e = 0; e < i.length; e++) {
                var s = i[e];
                0 === this.cxC && (this.cxC = s.Id), s.Id === this.cxC && (o = e);
                let t = !1;
                var h = ConfigManager_1.ConfigManager.DropCatchConfig.GetTargetRoleLevelInfo(a.Id, s.RoleId),
                    h = (a.GetLevelData(h.Id)?.IsUnlock && (!(0 < e) || (h = a.GetLastLevelData(h.Id)) && h.HasAnyStar) && (t = !0), {
                        BookCfgId: s.Id,
                        RoleCfgId: s.RoleId,
                        IsUnlock: t
                    });
                r.push(h)
            }
        }
        this.tFe.RefreshByData(r, () => {
            this.tFe.SelectGridProxy(o), this.t8C || (this.Xva?.Play("Start"), this.t8C = !0)
        })
    }
    DtC() {
        this.BBC();
        var t, e = this.tFe.GetDatas()?.find(t => t.BookCfgId === this.cxC);
        e && ((t = e?.IsUnlock) && DropCatchActivityController_1.DropCatchActivityController.SetNewRoleClicked(e.RoleCfgId), this.GetItem(10)?.SetUIActive(!t), this.GetItem(8)?.SetUIActive(t), this.GetVerticalLayout(6)?.RootUIComp?.SetUIActive(t), (e = this.dxC()) && (e = e.Id.toString(), this.SetSpriteByPath(StringUtils_1.StringUtils.Format(ROME_ICON_PATH, e, e), this.GetSprite(3), !1)), t ? this.xtC() : (this.kBC(), this.BtC()))
    }
    xtC() {
        var t, e = this.mxC();
        e && (this.GetText(4)?.ShowTextNew(e.Name), this.Hdo(), this.GetText(5)?.ShowTextNew(e.Desc), t = [], 0 < e.GuideMoveSpeed && t.push(e.GuideMoveSpeed), e.ReceiveRange && t.push(e.ReceiveRange), e.GuideEnergyGetRate && t.push(e.GuideEnergyGetRate), this.btC.RefreshByData(t))
    }
    BtC() {
        var t = this.mxC();
        t && this.SetTextureByPath(t.SilhouettePath, this.GetTexture(11)), this.GetText(4)?.ShowTextNew("CoinCatch_Character_UnlockName"), this.GetText(5)?.ShowTextNew("CoinCatch_Character_UnlockInfo")
    }
    kBC() {
        var t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(DropCatchActivityController_1.DropCatchActivityController.ActivityId);
        if (t) {
            var e = this.mxC();
            if (e) {
                const i = ConfigManager_1.ConfigManager.DropCatchConfig.GetTargetRoleLevelInfo(t.Id, e.Id);
                i && (e = t?.GetLevelData(i.Id)) && (t = TimeUtil_1.TimeUtil.GetServerTime(), e = e.UnlockTime - t, this.yNC(i.Id), 0 < e) && (this.xBC = TimerSystem_1.GameplayTimerSystem.Forever(() => {
                    this.yNC(i.Id)
                }, 1e3))
            }
        }
    }
    yNC(t) {
        t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(DropCatchActivityController_1.DropCatchActivityController.ActivityId).GetLevelUnlockHintText(t);
        t && this.GetText(12).SetText(t)
    }
    BBC() {
        TimerSystem_1.GameplayTimerSystem.Has(this.xBC) && TimerSystem_1.GameplayTimerSystem.Remove(this.xBC), this.xBC = void 0
    }
    async Hdo() {
        var t;
        this.CQg && (t = this.mxC()) && (t = {
            RoleId: t.Id
        }, this.CQg.OpenParam = t, await this.CQg.RefreshSpine(), this.CQg.PlayAnimation("idle_bowl_R"))
    }
}
exports.DropCatchRoleDetailView = DropCatchRoleDetailView;
//# sourceMappingURL=DropCatchRoleDetailView.js.map