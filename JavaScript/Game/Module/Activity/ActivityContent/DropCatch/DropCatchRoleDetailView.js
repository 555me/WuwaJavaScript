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
        super(...arguments), this.lqe = void 0, this.tFe = void 0, this.OiC = void 0, this.BGC = void 0, this
            .Xva = void 0, this.$pt = void 0, this.fqC = 0, this.vQg = void 0, this.GHC = !1, this.nFe = () => {
                var t = new DropCatchRoleItem_1.DropCatchRoleItem;
                return t.SetClickCallback(this.T81), t
            }, this.NiC = () => {
                return new DropCatchRoleInfoItem_1.DropCatchRoleInfoItem
            }, this.T81 = (t, e) => {
                this.fqC = t, this.tFe.SelectGridProxy(e), this.ViC(), this.$pt.PlayLevelSequenceByName(
                    "Switch")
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
        this.vQg = new DropCatchGameplayRoleView_1.DropCatchGameplayRoleView, await this.vQg
            .CreateThenShowByActorAsync(this.GetItem(9)
                .GetOwner()), this.Xva = this.GetGridLayout(1)
            .GetOwner()
            .GetComponentByClass(UE.UIInturnAnimController.StaticClass()), this.$pt = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem), this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this
            .lqe.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.lqe.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.tFe = new GenericLayout_1.GenericLayout(this.GetGridLayout(1), this.nFe), this.OiC =
            new GenericLayout_1.GenericLayout(this.GetVerticalLayout(6), this.NiC)
    }
    OnBeforeShow() {
        const e = this.OpenParam;
        var t = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchRoleBookAll();
        this.fqC = t?.find(t => t.RoleId === e?.OpenRoleConfigId)
            ?.Id ?? 0, this.HiC(), this.ViC()
    }
    OnBeforeHide() {
        this.kGC()
    }
    CqC() {
        return ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchRoleBookById(this.fqC)
    }
    pqC() {
        var t = this.CqC();
        if (t) return ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchRoleById(t?.RoleId)
    }
    HiC() {
        var i = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchRoleBookAll(),
            r = [];
        let o = 0;
        if (i) {
            var a = ModelManager_1.ModelManager.ActivityModel.GetActivityById(DropCatchActivityController_1
                .DropCatchActivityController.ActivityId);
            for (let e = 0; e < i.length; e++) {
                var s = i[e];
                0 === this.fqC && (this.fqC = s.Id), s.Id === this.fqC && (o = e);
                let t = !1;
                var h = ConfigManager_1.ConfigManager.DropCatchConfig.GetTargetRoleLevelInfo(a.Id, s.RoleId),
                    h = (a.GetLevelData(h.Id)
                        ?.IsUnlock && (!(0 < e) || (h = a.GetLastLevelData(h.Id)) && h.HasAnyStar) && (t = !
                        0), {
                            BookCfgId: s.Id,
                            RoleCfgId: s.RoleId,
                            IsUnlock: t
                        });
                r.push(h)
            }
        }
        this.tFe.RefreshByData(r, () => {
            this.tFe.SelectGridProxy(o), this.GHC || (this.Xva?.Play("Start"), this.GHC = !0)
        })
    }
    ViC() {
        this.kGC();
        var t, e = this.tFe.GetDatas()
            ?.find(t => t.BookCfgId === this.fqC);
        e && ((t = e?.IsUnlock) && DropCatchActivityController_1.DropCatchActivityController.SetNewRoleClicked(e
                .RoleCfgId), this.GetItem(10)
            ?.SetUIActive(!t), this.GetItem(8)
            ?.SetUIActive(t), this.GetVerticalLayout(6)
            ?.RootUIComp?.SetUIActive(t), (e = this.CqC()) && (e = e.Id.toString(), this.SetSpriteByPath(
                StringUtils_1.StringUtils.Format(ROME_ICON_PATH, e, e), this.GetSprite(3), !1)), t ? this
            .jiC() : (this.qGC(), this.$iC()))
    }
    jiC() {
        var t, e = this.pqC();
        e && (this.GetText(4)
            ?.ShowTextNew(e.Name), this.Hdo(), this.GetText(5)
            ?.ShowTextNew(e.Desc), t = [], 0 < e.GuideMoveSpeed && t.push(e.GuideMoveSpeed), e
            .ReceiveRange && t.push(e.ReceiveRange), e.GuideEnergyGetRate && t.push(e.GuideEnergyGetRate),
            this.OiC.RefreshByData(t))
    }
    $iC() {
        var t = this.pqC();
        t && this.SetTextureByPath(t.SilhouettePath, this.GetTexture(11)), this.GetText(4)
            ?.ShowTextNew("CoinCatch_Character_UnlockName"), this.GetText(5)
            ?.ShowTextNew("CoinCatch_Character_UnlockInfo")
    }
    qGC() {
        var t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(DropCatchActivityController_1
            .DropCatchActivityController.ActivityId);
        if (t) {
            var e = this.pqC();
            if (e) {
                const i = ConfigManager_1.ConfigManager.DropCatchConfig.GetTargetRoleLevelInfo(t.Id, e.Id);
                i && (e = t?.GetLevelData(i.Id)) && (t = TimeUtil_1.TimeUtil.GetServerTime(), e = e.UnlockTime -
                    t, this.Y8C(i.Id), 0 < e) && (this.BGC = TimerSystem_1.GameplayTimerSystem.Forever(
            () => {
                    this.Y8C(i.Id)
                }, 1e3))
            }
        }
    }
    Y8C(t) {
        t = ModelManager_1.ModelManager.ActivityModel.GetActivityById(DropCatchActivityController_1
                .DropCatchActivityController.ActivityId)
            .GetLevelUnlockHintText(t);
        t && this.GetText(12)
            .SetText(t)
    }
    kGC() {
        TimerSystem_1.GameplayTimerSystem.Has(this.BGC) && TimerSystem_1.GameplayTimerSystem.Remove(this.BGC),
            this.BGC = void 0
    }
    async Hdo() {
        var t;
        this.vQg && (t = this.pqC()) && (t = {
            RoleId: t.Id
        }, this.vQg.OpenParam = t, await this.vQg.RefreshSpine(), this.vQg.PlayAnimation("idle_bowl_R"))
    }
}
exports.DropCatchRoleDetailView = DropCatchRoleDetailView;
//# sourceMappingURL=DropCatchRoleDetailView.js.map
