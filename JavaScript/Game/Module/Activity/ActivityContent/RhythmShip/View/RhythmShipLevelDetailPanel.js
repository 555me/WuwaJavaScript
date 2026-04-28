"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipLevelDetailPanel = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    RhythmShipController_1 = require("../RhythmShipController"),
    RhythmShipDefine_1 = require("../RhythmShipDefine");
class RhythmShipLevelDetailPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.yq = 0, this.keC = 0, this.ebl = void 0, this.qeC = void 0, this.OeC = void 0, this.GeC = void 0, this.FeC = void 0, this.$be = void 0, this.vke = () => {
            return new StarItem
        }, this.Qt1 = () => {
            var i = ModelManager_1.ModelManager.RhythmShipModel.ActivityData;
            i && ((i = i.CurrentRole) ? (i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmRoleById(i)) && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), i.RoleNameText), this.SetTextureByPath(i.RoleHeadTexture, this.GetTexture(13))) : this.GetItem(11).SetUIActive(!1))
        }, this.NeC = () => {
            var i = {
                LevelId: this.yq,
                SubLevelId: this.keC
            };
            UiManager_1.UiManager.OpenView("RhythmShipRatingView", i)
        }, this.tNm = () => {
            var i;
            ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelIsUnlock(this.keC) ? (i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(this.yq)) && (i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipPlanetById(i.Planet), ModelManager_1.ModelManager.LoadingModel.SetSpecifiedLoadingConfigId(i?.LoadingId), RhythmShipController_1.RhythmShipController.StartRequest(this.keC, this.yq)) : (i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(this.keC), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(i?.LockTips ?? "RhythmShipLevelLockTips"))
        }, this.VeC = () => {
            UiManager_1.UiManager.OpenView("RhythmShipChoseRoleView")
        }, this.HeC = (i, t) => {
            this.keC !== i && (this.keC = i, t !== this.ebl && 2 !== this.ebl?.ToggleState && this.ebl?.SetToggleState(0), this.ebl = t, this.jeC())
        }, this.PeC = (i, t, e) => {
            e && this.$eC()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIHorizontalLayout],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UITexture],
            [9, UE.UIButtonComponent],
            [10, UE.UIButtonComponent],
            [11, UE.UIItem],
            [13, UE.UITexture],
            [14, UE.UIButtonComponent],
            [15, UE.UIItem]
        ], this.BtnBindInfo = [
            [9, this.NeC],
            [10, this.tNm],
            [14, this.VeC]
        ]
    }
    async OnBeforeStartAsync() {
        var i = [];
        this.qeC = new SongDetailPanel, i.push(this.qeC.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), this.OeC = new DifficultyItem, i.push(this.OeC.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())), this.GeC = new DifficultyItem, i.push(this.GeC.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())), this.FeC = new DifficultyItem, i.push(this.FeC.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())), await Promise.all(i), this.OeC.OnClickToggleCallBack = this.HeC, this.GeC.OnClickToggleCallBack = this.HeC, this.FeC.OnClickToggleCallBack = this.HeC
    }
    OnStart() {
        this.$be = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), this.vke, this.GetItem(5).GetOwner()), this.Qt1(), this.$eC(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmShipSelectRoleRefresh, this.Qt1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, this.PeC)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmShipSelectRoleRefresh, this.Qt1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, this.PeC)
    }
    RefreshPanelByLevelId(i, t) {
        this.yq = i;
        var e, i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(i);
        i && (this.qeC?.RefreshPanelByLevelId(this.yq), e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipPlanetById(i.Planet), this.GetItem(11).SetUIActive(2 !== e?.Type), e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelByLevelId(this.yq), RhythmShipController_1.RhythmShipController.PlayLoopAudioEvent(i.BgmEvent), this.OeC?.RefreshPanel(e?.find(i => 1 === i.Difficulty)?.Id ?? 0), this.GeC?.RefreshPanel(e?.find(i => 2 === i.Difficulty)?.Id ?? 0), this.FeC?.RefreshPanel(e?.find(i => 3 === i.Difficulty)?.Id ?? 0), this.aWC(e, t))
    }
    aWC(i, t) {
        let e = 0;
        if (t && ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelIsUnlock(t)) e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(t)?.Difficulty ?? 0;
        else if (i)
            for (const s of i) ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelIsUnlock(s.Id) && !ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelInfoMapBySubLevelId(s.Id)?.get(s.Id)?.uxf && e < s.Difficulty && (e = s.Difficulty);
        switch (e) {
            case 1:
                this.OeC?.SelectToggle();
                break;
            case 2:
                this.GeC?.SelectToggle();
                break;
            case 3:
                this.FeC?.SelectToggle();
                break;
            default:
                this.OeC?.SelectToggle()
        }
        this.hWC()
    }
    hWC() {
        var i = [];
        this.lWC(this.OeC) && i.push(this.OeC.SubLevelId), this.lWC(this.GeC) && i.push(this.GeC.SubLevelId), this.lWC(this.FeC) && i.push(this.FeC.SubLevelId), i.length <= 0 || RhythmShipController_1.RhythmShipController.RhythmSetRedDotRequest(void 0, i, void 0)
    }
    lWC(i) {
        return !!i && i.IsUnLock && i.HaveRedDotItem
    }
    jeC() {
        let t = 0;
        for (const s of ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelByLevelId(this.yq) ?? []) s.Id === this.keC && (t = s.StarLevel);
        var e = [];
        for (let i = 1; i <= RhythmShipDefine_1.RHYTHMSHIP_MAX_DIFFICUTY_STAR; i++) i <= t ? e.push(!0) : e.push(!1);
        this.$be?.RefreshByData(e);
        var i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(this.keC),
            i = (this.GetButton(9).RootUIComp.SetUIActive(3 === i?.Difficulty), ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelInfoMapBySubLevelId(this.keC)?.get(this.keC));
        i && 0 !== i.cxf ? (this.GetText(6).SetText(i.cxf.toString()), this.GetText(7).SetText(i.Ozg / 100 + "%"), i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(RhythmShipDefine_1.rhythmShipLevelRatingSettlementTexture[i.Gzg]), this.GetTexture(8).SetUIActive(!0), this.SetTextureByPath(i, this.GetTexture(8))) : (this.GetText(6).SetText("----"), this.GetText(7).SetText("----"), this.GetTexture(8).SetUIActive(!1))
    }
    $eC() {
        this.GetItem(15).SetUIActive(ModelManager_1.ModelManager.RhythmShipModel.GetAnyRoleRedDotActive())
    }
}
exports.RhythmShipLevelDetailPanel = RhythmShipLevelDetailPanel;
class SongDetailPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIText]
        ]
    }
    RefreshPanelByLevelId(i) {
        i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(i);
        i && (this.SetTextureByPath(i.DesTexture, this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.DesName), this.GetText(4).SetText(i.TimeText))
    }
}
class DifficultyItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SubLevelId = 0, this.IsUnLock = !1, this.HaveRedDotItem = !1, this.OnClickToggleCallBack = void 0, this.kqe = () => {
            var i;
            this.IsUnLock || (i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(this.SubLevelId), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(i?.LockTips ?? "RhythmShipLevelLockTips")), this.OnClickToggleCallBack?.(this.SubLevelId, this.GetExtendToggle(0))
        }, this.mPC = () => {
            var i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(this.SubLevelId);
            ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(i?.LockTips ?? "RhythmShipLevelLockTips")
        }, this.PeC = (i, t, e) => {
            t?.includes(this.SubLevelId) && (this.HaveRedDotItem = !1, this.GetItem(1).SetUIActive(!1))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, this.PeC), this.GetExtendToggle(0).OnUndeterminedClicked.Add(this.mPC)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, this.PeC)
    }
    RefreshPanel(i) {
        var t;
        i <= 0 ? this.SetUiActive(!1) : (this.SetUiActive(!0), this.SubLevelId = i, t = ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelInfoMapBySubLevelId(i)?.get(i)?.uxf ?? !1, this.GetItem(3).SetUIActive(t), this.IsUnLock = ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelIsUnlock(i), this.GetItem(2).SetUIActive(!this.IsUnLock), this.HaveRedDotItem = ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelRedDotActive(i), this.GetItem(1).SetUIActive(this.HaveRedDotItem), this.GetExtendToggle(0).SetToggleStateForce(this.IsUnLock ? 0 : 2, !1))
    }
    SelectToggle() {
        this.IsUnLock && this.GetExtendToggle(0).SetToggleStateForce(1, !0)
    }
}
class StarItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIItem]
        ]
    }
    Refresh(i, t, e) {
        this.GetItem(1).SetUIActive(i)
    }
}
//# sourceMappingURL=RhythmShipLevelDetailPanel.js.map