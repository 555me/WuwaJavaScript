"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipPauseView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    RhythmShipDefine_1 = require("../RhythmShipDefine");
class RhythmShipPauseView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.iiC = void 0, this.vwc = void 0, this.diC = 1, this.DSi =
        () => {
            ControllerHolder_1.ControllerHolder.RhythmGameController.OnStopRhythmGame(!0);
            var e = ModelManager_1.ModelManager.RhythmShipModel.RhythmShipLevelId,
                i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(e)
                ?.Planet,
                i = {
                    OpenShowType: this.diC,
                    PlanetId: i,
                    LevelId: e,
                    SubLevelId: ModelManager_1.ModelManager.RhythmShipModel.RhythmShipSubLevelId
                };
            UiManager_1.UiManager.OpenView("RhythmShipChoseLevelView", i)
        }, this.riC = () => {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.RestartInstanceDungeon()
        }, this.$$C = () => {
            UiManager_1.UiManager.OpenView("RhythmShipSetView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.DSi],
            [2, this.riC],
            [5, this.$$C]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.GetItem(0);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(e
            .GetOwner()), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.iiC = new SongDetailPanel, await this.iiC.CreateThenShowByActorAsync(this.GetItem(3)
            .GetOwner()), this.vwc = new RoleDetailPanel, await this.vwc.CreateThenShowByActorAsync(this
            .GetItem(4)
            .GetOwner())
    }
    OnStart() {
        this.GetButton(5)
            .RootUIComp.SetUIActive(!1);
        var e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(ModelManager_1
            .ModelManager.RhythmShipModel.RhythmShipLevelId);
        e && (this.diC = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipPlanetById(e.Planet)
            .Type, this.iiC?.RefreshPanel(), this.vwc?.RefreshPanel())
    }
}
exports.RhythmShipPauseView = RhythmShipPauseView;
class SongDetailPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$be = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIHorizontalLayout],
            [7, UE.UIItem]
        ]
    }
    OnStart() {
        this.$be = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6), () => new StarItem)
    }
    RefreshPanel() {
        var e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(ModelManager_1
            .ModelManager.RhythmShipModel.RhythmShipLevelId);
        if (e) {
            this.SetTextureByPath(e.DesTexture, this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(1), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.DesName), this
                .GetText(5)
                .SetText(ModelManager_1.ModelManager.RhythmShipModel.GetCurrentPauseTime() + "/" + e.TimeText);
            e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(ModelManager_1
                .ModelManager.RhythmShipModel.RhythmShipSubLevelId);
            if (e) {
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), RhythmShipDefine_1
                    .rhythmShipDifficultyText[e.Difficulty]);
                let i = 0;
                for (const a of ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelByLevelId(
                        ModelManager_1.ModelManager.RhythmShipModel.RhythmShipLevelId) ?? [])
                    if (a.Id === ModelManager_1.ModelManager.RhythmShipModel.RhythmShipSubLevelId) {
                        i = a.StarLevel;
                        break
                    } var t = [];
                for (let e = 1; e <= RhythmShipDefine_1.RHYTHMSHIP_MAX_DIFFICUTY_STAR; e++) e <= i ? t.push(!
                    0) : t.push(!1);
                this.$be?.RefreshByData(t)
            }
        }
    }
}
class StarItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIItem]
        ]
    }
    Refresh(e, i, t) {
        this.GetItem(1)
            .SetUIActive(e)
    }
}
class RoleDetailPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ]
    }
    RefreshPanel() {
        var e;
        ModelManager_1.ModelManager.RhythmShipModel.RhythmShipLevelRole <= 0 ? (this.GetItem(5)
            .SetUIActive(!0), this.GetItem(0)
            .SetUIActive(!1)) : (this.GetItem(5)
            .SetUIActive(!1), this.GetItem(0)
            .SetUIActive(!0), (e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmRoleById(
                ModelManager_1.ModelManager.RhythmShipModel.RhythmShipLevelRole)) && (LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(3), e.RoleNameText), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(4), e.RoleDesText), this.SetTextureByPath(e.RoleHeadTexture, this.GetTexture(
                    1)), e.SkillIcon ? (this.GetItem(6)
                    .SetUIActive(!0), this.SetTextureByPath(e.SkillIcon, this.GetTexture(2))) : this
                .GetItem(6)
                .SetUIActive(!1)))
    }
}
//# sourceMappingURL=RhythmShipPauseView.js.map
