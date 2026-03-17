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
        super(...arguments), this.lqe = void 0, this.tFe = void 0, this.ntC = void 0, this.iEC = void 0, this.Xva = void 0, this.$pt = void 0, this.nMC = 0, this.DKg = void 0, this.oIC = !1, this.nFe = () => {
            var t = new DropCatchRoleItem_1.DropCatchRoleItem;
            return t.SetClickCallback(this.T81), t
        }, this.htC = () => {
            return new DropCatchRoleInfoItem_1.DropCatchRoleInfoItem
        }, this.T81 = (t, e) => {
            this.nMC = t, this.tFe.SelectGridProxy(e), this.ltC(), this.$pt.PlayLevelSequenceByName("Switch")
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
        this.DKg = new DropCatchGameplayRoleView_1.DropCatchGameplayRoleView, await this.DKg.CreateThenShowByActorAsync(this.GetItem(9).GetOwner()), this.Xva = this.GetGridLayout(1).GetOwner().GetComponentByClass(UE.UIInturnAnimController.StaticClass()), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.tFe = new GenericLayout_1.GenericLayout(this.GetGridLayout(1), this.nFe), this.ntC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(6), this.htC)
    }
    OnBeforeShow() {
        const e = this.OpenParam;
        var t = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchRoleBookAll();
        this.nMC = t?.find(t => t.RoleId === e?.OpenRoleConfigId)?.Id ?? 0, this._tC(), this.ltC()
    }
    OnBeforeHide() {
        this.rEC()
    }
    sMC() {
        return ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchRoleBookById(this.nMC)
    }
    aMC() {
        var t = this.sMC();
        if (t) return ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchRoleById(t?.RoleId)
    }
    _tC() {
        var i = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchRoleBookAll(),
            r = [];
        let o = 0;
        if (i) {
            var a = ModelManager_1.ModelManager.ActivityModel.GetActivityById(DropCatchActivityController_1.DropCatchActivityController.ActivityId);
            for (let e = 0; e < i.length; e++) {
                var s = i[e];
                0 === this.nMC && (this.nMC = s.Id), s.Id === this.nMC && (o = e);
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
            this.tFe.SelectGridProxy(o), this.oIC || (this.Xva?.Play("Start"), this.oIC = !0)
        })
    }
    ltC() {
        this.rEC();
        var t, e = this.tFe.GetDatas()?.find(t => t.BookCfgId === this.nMC);
        e && ((t = e?.IsUnlock) && DropCatchActivityController_1.DropCatchActivityController.SetNewRoleClicked(e.RoleCfgId), this.GetItem(10)?.SetUIActive(!t), this.GetItem(8)?.SetUIActive(t), this.GetVerticalLayout(6)?.RootUIComp?.SetUIActive(t), (e = this.sMC()) && (e = e.Id.toString(), this.SetSpriteByPath(StringUtils_1.StringUtils.Format(ROME_ICON_PATH, e, e), this.GetSprite(3), !1)), t ? this.utC() : (this.oEC(), this.ctC()))
    }
    utC() {
        var t, e = this.aMC();
        e && (this.GetText(4)?.ShowTextNew(e.Name), this.Hdo(), this.GetText(5)?.ShowTextNew(e.Desc), t = [], 0 < e.GuideMoveSpeed && t.push(e.GuideMoveSpeed), e.ReceiveRange && t.push(e.ReceiveRange), e.GuideEnergyGetRate && t.push(e.GuideEnergyGetRate), this.ntC.RefreshByData(t))
    }
    ctC() {
        var t = this.aMC();
        t && this.SetTextureByPath(t.SilhouettePath, this.GetTexture(11)), this.GetText(4)?.ShowTextNew("CoinCatch_Character_UnlockName"), this.GetText(5)?.ShowTextNew("CoinCatch_Character_UnlockInfo")
    }
    oEC() {
        var t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(DropCatchActivityController_1.DropCatchActivityController.ActivityId);
        if (t) {
            var e = this.aMC();
            if (e) {
                const i = ConfigManager_1.ConfigManager.DropCatchConfig.GetTargetRoleLevelInfo(t.Id, e.Id);
                i && (e = t?.GetLevelData(i.Id)) && (t = TimeUtil_1.TimeUtil.GetServerTime(), e = e.UnlockTime - t, this.FEC(i.Id), 0 < e) && (this.iEC = TimerSystem_1.GameplayTimerSystem.Forever(() => {
                    this.FEC(i.Id)
                }, 1e3))
            }
        }
    }
    FEC(t) {
        t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(DropCatchActivityController_1.DropCatchActivityController.ActivityId).GetLevelUnlockHintText(t);
        t && this.GetText(12).SetText(t)
    }
    rEC() {
        TimerSystem_1.GameplayTimerSystem.Has(this.iEC) && TimerSystem_1.GameplayTimerSystem.Remove(this.iEC), this.iEC = void 0
    }
    async Hdo() {
        var t;
        this.DKg && (t = this.aMC()) && (t = {
            RoleId: t.Id
        }, this.DKg.OpenParam = t, await this.DKg.RefreshSpine(), this.DKg.PlayAnimation("idle_bowl_R"))
    }
}
exports.DropCatchRoleDetailView = DropCatchRoleDetailView;
//# sourceMappingURL=DropCatchRoleDetailView.js.map