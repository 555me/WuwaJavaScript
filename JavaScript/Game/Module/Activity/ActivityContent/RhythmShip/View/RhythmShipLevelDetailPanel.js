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
        super(...arguments), this.yq = 0, this.WtC = 0, this.ebl = void 0, this.KtC = void 0, this.QtC = void 0,
            this.XtC = void 0, this.YtC = void 0, this.$be = void 0, this.vke = () => {
                return new StarItem
            }, this.Qt1 = () => {
                var i = ModelManager_1.ModelManager.RhythmShipModel.ActivityData;
                i && ((i = i.CurrentRole) ? (i = ConfigManager_1.ConfigManager.RhythmShipConfig
                        .GetRhythmRoleById(i)) && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), i
                        .RoleNameText), this.SetTextureByPath(i.RoleHeadTexture, this.GetTexture(13))) :
                    this.GetItem(11)
                    .SetUIActive(!1))
            }, this.JtC = () => {
                var i = {
                    LevelId: this.yq,
                    SubLevelId: this.WtC
                };
                UiManager_1.UiManager.OpenView("RhythmShipRatingView", i)
            }, this.tNm = () => {
                var i;
                ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelIsUnlock(this.WtC) ? (i = ConfigManager_1
                    .ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(this.yq)) && (i = ConfigManager_1
                    .ConfigManager.RhythmShipConfig.GetRhythmShipPlanetById(i.Planet), ModelManager_1
                    .ModelManager.LoadingModel.SetSpecifiedLoadingConfigId(i?.LoadingId),
                    RhythmShipController_1.RhythmShipController.StartRequest(this.WtC, this.yq)) : (i =
                    ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(this.WtC),
                    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(i?.LockTips ??
                        "RhythmShipLevelLockTips"))
            }, this.ztC = () => {
                UiManager_1.UiManager.OpenView("RhythmShipChoseRoleView")
            }, this.ZtC = (i, t) => {
                this.WtC !== i && (this.WtC = i, t !== this.ebl && 2 !== this.ebl?.ToggleState && this.ebl
                    ?.SetToggleState(0), this.ebl = t, this.eiC())
            }, this.FtC = (i, t, e) => {
                e && this.tiC()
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
            [9, this.JtC],
            [10, this.tNm],
            [14, this.ztC]
        ]
    }
    async OnBeforeStartAsync() {
        var i = [];
        this.KtC = new SongDetailPanel, i.push(this.KtC.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())), this.QtC = new DifficultyItem, i.push(this.QtC.CreateThenShowByActorAsync(this
                .GetItem(1)
                .GetOwner())), this.XtC = new DifficultyItem, i.push(this.XtC.CreateThenShowByActorAsync(this
                .GetItem(2)
                .GetOwner())), this.YtC = new DifficultyItem, i.push(this.YtC.CreateThenShowByActorAsync(this
                .GetItem(3)
                .GetOwner())), await Promise.all(i), this.QtC.OnClickToggleCallBack = this.ZtC, this.XtC
            .OnClickToggleCallBack = this.ZtC, this.YtC.OnClickToggleCallBack = this.ZtC
    }
    OnStart() {
        this.$be = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), this.vke, this.GetItem(5)
            .GetOwner()), this.Qt1(), this.tiC(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnRhythmShipSelectRoleRefresh, this.Qt1), EventSystem_1.EventSystem.Add(EventDefine_1
            .EEventName.OnRhythmShipRedDotRefresh, this.FtC)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmShipSelectRoleRefresh, this.Qt1),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, this.FtC)
    }
    RefreshPanelByLevelId(i, t) {
        this.yq = i;
        var e, i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(i);
        i && (this.KtC?.RefreshPanelByLevelId(this.yq), e = ConfigManager_1.ConfigManager.RhythmShipConfig
            .GetRhythmShipPlanetById(i.Planet), this.GetItem(11)
            .SetUIActive(2 !== e?.Type), e = ConfigManager_1.ConfigManager.RhythmShipConfig
            .GetRhythmShipSubLevelByLevelId(this.yq), RhythmShipController_1.RhythmShipController
            .PlayLoopAudioEvent(i.BgmEvent), this.QtC?.RefreshPanel(e?.find(i => 1 === i.Difficulty)
                ?.Id ?? 0), this.XtC?.RefreshPanel(e?.find(i => 2 === i.Difficulty)
                ?.Id ?? 0), this.YtC?.RefreshPanel(e?.find(i => 3 === i.Difficulty)
                ?.Id ?? 0), this.yJC(e, t))
    }
    yJC(i, t) {
        let e = 0;
        if (t && ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelIsUnlock(t)) e = ConfigManager_1
            .ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(t)
            ?.Difficulty ?? 0;
        else if (i)
            for (const s of i) ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelIsUnlock(s.Id) && !
                ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelInfoMapBySubLevelId(s.Id)
                ?.get(s.Id)
                ?.uxf && e < s.Difficulty && (e = s.Difficulty);
        switch (e) {
            case 1:
                this.QtC?.SelectToggle();
                break;
            case 2:
                this.XtC?.SelectToggle();
                break;
            case 3:
                this.YtC?.SelectToggle();
                break;
            default:
                this.QtC?.SelectToggle()
        }
        this.SJC()
    }
    SJC() {
        var i = [];
        this.MJC(this.QtC) && i.push(this.QtC.SubLevelId), this.MJC(this.XtC) && i.push(this.XtC.SubLevelId),
            this.MJC(this.YtC) && i.push(this.YtC.SubLevelId), i.length <= 0 || RhythmShipController_1
            .RhythmShipController.RhythmSetRedDotRequest(void 0, i, void 0)
    }
    MJC(i) {
        return !!i && i.IsUnLock && i.HaveRedDotItem
    }
    eiC() {
        let t = 0;
        for (const s of ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelByLevelId(this
                .yq) ?? []) s.Id === this.WtC && (t = s.StarLevel);
        var e = [];
        for (let i = 1; i <= RhythmShipDefine_1.RHYTHMSHIP_MAX_DIFFICUTY_STAR; i++) i <= t ? e.push(!0) : e
            .push(!1);
        this.$be?.RefreshByData(e);
        var i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(this.WtC),
            i = (this.GetButton(9)
                .RootUIComp.SetUIActive(3 === i?.Difficulty), ModelManager_1.ModelManager.RhythmShipModel
                .GetSubLevelInfoMapBySubLevelId(this.WtC)
                ?.get(this.WtC));
        i && 0 !== i.cxf ? (this.GetText(6)
            .SetText(i.cxf.toString()), this.GetText(7)
            .SetText(i.QZg / 100 + "%"), i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                RhythmShipDefine_1.rhythmShipLevelRatingSettlementTexture[i.XZg]), this.GetTexture(8)
            .SetUIActive(!0), this.SetTextureByPath(i, this.GetTexture(8))) : (this.GetText(6)
            .SetText("----"), this.GetText(7)
            .SetText("----"), this.GetTexture(8)
            .SetUIActive(!1))
    }
    tiC() {
        this.GetItem(15)
            .SetUIActive(ModelManager_1.ModelManager.RhythmShipModel.GetAnyRoleRedDotActive())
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
        i && (this.SetTextureByPath(i.DesTexture, this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(1), i.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.DesName), this
            .GetText(4)
            .SetText(i.TimeText))
    }
}
class DifficultyItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SubLevelId = 0, this.IsUnLock = !1, this.HaveRedDotItem = !1, this
            .OnClickToggleCallBack = void 0, this.kqe = () => {
                var i;
                this.IsUnLock || (i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(
                            this.SubLevelId), ScrollingTipsController_1.ScrollingTipsController
                        .ShowTipsByTextId(i?.LockTips ?? "RhythmShipLevelLockTips")), this.OnClickToggleCallBack
                    ?.(this.SubLevelId, this.GetExtendToggle(0))
            }, this.sxC = () => {
                var i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(this
                    .SubLevelId);
                ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(i?.LockTips ??
                    "RhythmShipLevelLockTips")
            }, this.FtC = (i, t, e) => {
                t?.includes(this.SubLevelId) && (this.HaveRedDotItem = !1, this.GetItem(1)
                    .SetUIActive(!1))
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
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, this.FtC), this
            .GetExtendToggle(0)
            .OnUndeterminedClicked.Add(this.sxC)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, this.FtC)
    }
    RefreshPanel(i) {
        var t;
        i <= 0 ? this.SetUiActive(!1) : (this.SetUiActive(!0), this.SubLevelId = i, t = ModelManager_1
            .ModelManager.RhythmShipModel.GetSubLevelInfoMapBySubLevelId(i)
            ?.get(i)
            ?.uxf ?? !1, this.GetItem(3)
            .SetUIActive(t), this.IsUnLock = ModelManager_1.ModelManager.RhythmShipModel
            .GetSubLevelIsUnlock(i), this.GetItem(2)
            .SetUIActive(!this.IsUnLock), this.HaveRedDotItem = ModelManager_1.ModelManager.RhythmShipModel
            .GetSubLevelRedDotActive(i), this.GetItem(1)
            .SetUIActive(this.HaveRedDotItem), this.GetExtendToggle(0)
            .SetToggleStateForce(this.IsUnLock ? 0 : 2, !1))
    }
    SelectToggle() {
        this.IsUnLock && this.GetExtendToggle(0)
            .SetToggleStateForce(1, !0)
    }
}
class StarItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIItem]
        ]
    }
    Refresh(i, t, e) {
        this.GetItem(1)
            .SetUIActive(i)
    }
}
//# sourceMappingURL=RhythmShipLevelDetailPanel.js.map
