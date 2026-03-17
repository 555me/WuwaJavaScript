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
        super(...arguments), this.yq = 0, this.heC = 0, this.ebl = void 0, this.leC = void 0, this._eC = void 0, this.ueC = void 0, this.ceC = void 0, this.$be = void 0, this.vke = () => {
            return new StarItem
        }, this.Qt1 = () => {
            var i = ModelManager_1.ModelManager.RhythmShipModel.ActivityData;
            i && ((i = i.CurrentRole) ? (i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmRoleById(i)) && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), i.RoleNameText), this.SetTextureByPath(i.RoleHeadTexture, this.GetTexture(13))) : this.GetItem(11).SetUIActive(!1))
        }, this.deC = () => {
            var i = {
                LevelId: this.yq,
                SubLevelId: this.heC
            };
            UiManager_1.UiManager.OpenView("RhythmShipRatingView", i)
        }, this.tNm = () => {
            var i;
            ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelIsUnlock(this.heC) ? (i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(this.yq)) && (i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipPlanetById(i.Planet), ModelManager_1.ModelManager.LoadingModel.SetSpecifiedLoadingConfigId(i?.LoadingId), RhythmShipController_1.RhythmShipController.StartRequest(this.heC, this.yq)) : (i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(this.heC), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(i?.LockTips ?? "RhythmShipLevelLockTips"))
        }, this.meC = () => {
            UiManager_1.UiManager.OpenView("RhythmShipChoseRoleView")
        }, this.feC = (i, t) => {
            this.heC !== i && (this.heC = i, t !== this.ebl && 2 !== this.ebl?.ToggleState && this.ebl?.SetToggleState(0), this.ebl = t, this.geC())
        }, this.ieC = (i, t, e) => {
            e && this.CeC()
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
            [9, this.deC],
            [10, this.tNm],
            [14, this.meC]
        ]
    }
    async OnBeforeStartAsync() {
        var i = [];
        this.leC = new SongDetailPanel, i.push(this.leC.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), this._eC = new DifficultyItem, i.push(this._eC.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())), this.ueC = new DifficultyItem, i.push(this.ueC.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())), this.ceC = new DifficultyItem, i.push(this.ceC.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())), await Promise.all(i), this._eC.OnClickToggleCallBack = this.feC, this.ueC.OnClickToggleCallBack = this.feC, this.ceC.OnClickToggleCallBack = this.feC
    }
    OnStart() {
        this.$be = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), this.vke, this.GetItem(5).GetOwner()), this.Qt1(), this.CeC(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmShipSelectRoleRefresh, this.Qt1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, this.ieC)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmShipSelectRoleRefresh, this.Qt1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, this.ieC)
    }
    RefreshPanelByLevelId(t, e) {
        this.yq = t;
        t = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(t);
        if (t) {
            this.leC?.RefreshPanelByLevelId(this.yq);
            var s = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipPlanetById(t.Planet),
                s = (this.GetItem(11).SetUIActive(2 !== s?.Type), ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelByLevelId(this.yq));
            RhythmShipController_1.RhythmShipController.PlayLoopAudioEvent(t.BgmEvent), this._eC?.RefreshPanel(s?.find(i => 1 === i.Difficulty)?.Id ?? 0), this.ueC?.RefreshPanel(s?.find(i => 2 === i.Difficulty)?.Id ?? 0), this.ceC?.RefreshPanel(s?.find(i => 3 === i.Difficulty)?.Id ?? 0);
            let i = 0;
            if (e && ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelIsUnlock(e)) i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(e)?.Difficulty ?? 0;
            else if (s)
                for (const h of s) ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelIsUnlock(h.Id) && !ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelInfoMapBySubLevelId(h.Id)?.get(h.Id)?.uxf && i < h.Difficulty && (i = h.Difficulty);
            switch (i) {
                case 1:
                    this._eC?.SelectToggle();
                    break;
                case 2:
                    this.ueC?.SelectToggle();
                    break;
                case 3:
                    this.ceC?.SelectToggle();
                    break;
                default:
                    this._eC?.SelectToggle()
            }
        }
    }
    geC() {
        let t = 0;
        for (const s of ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelByLevelId(this.yq) ?? []) s.Id === this.heC && (t = s.StarLevel);
        var e = [];
        for (let i = 1; i <= RhythmShipDefine_1.RHYTHMSHIP_MAX_DIFFICUTY_STAR; i++) i <= t ? e.push(!0) : e.push(!1);
        this.$be?.RefreshByData(e);
        var i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(this.heC),
            i = (this.GetButton(9).RootUIComp.SetUIActive(3 === i?.Difficulty), ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelInfoMapBySubLevelId(this.heC)?.get(this.heC));
        i ? (this.GetText(6).SetText(i.cxf.toString()), this.GetText(7).SetText(i.dzg + "%"), i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(RhythmShipDefine_1.rhythmShipLevelRatingSettlementTexture[i.mzg]), this.GetTexture(8).SetUIActive(!0), this.SetTextureByPath(i, this.GetTexture(8))) : (this.GetText(6).SetText("----"), this.GetText(7).SetText("----"), this.GetTexture(8).SetUIActive(!1))
    }
    CeC() {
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
        super(...arguments), this.SubLevelId = 0, this.DKi = !1, this.neC = !1, this.OnClickToggleCallBack = void 0, this.kqe = () => {
            var i;
            this.DKi || (i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(this.SubLevelId), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(i?.LockTips ?? "RhythmShipLevelLockTips")), this.OnClickToggleCallBack?.(this.SubLevelId, this.GetExtendToggle(0)), this.DKi && this.neC && RhythmShipController_1.RhythmShipController.RhythmSetRedDotRequest(void 0, this.SubLevelId, void 0)
        }, this.cyC = () => {
            var i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(this.SubLevelId);
            ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(i?.LockTips ?? "RhythmShipLevelLockTips")
        }, this.ieC = (i, t, e) => {
            this.SubLevelId === t && (this.neC = !1, this.GetItem(1).SetUIActive(!1))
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
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, this.ieC), this.GetExtendToggle(0).OnUndeterminedClicked.Add(this.cyC)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, this.ieC)
    }
    RefreshPanel(i) {
        var t;
        i <= 0 ? this.SetUiActive(!1) : (this.SetUiActive(!0), this.SubLevelId = i, t = ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelInfoMapBySubLevelId(i)?.get(i)?.uxf ?? !1, this.GetItem(3).SetUIActive(t), this.DKi = ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelIsUnlock(i), this.GetItem(2).SetUIActive(!this.DKi), this.neC = ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelRedDotActive(i), this.GetItem(1).SetUIActive(this.neC), this.GetExtendToggle(0).SetToggleStateForce(this.DKi ? 0 : 2, !1))
    }
    SelectToggle() {
        this.DKi && this.GetExtendToggle(0).SetToggleStateForce(1, !0)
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