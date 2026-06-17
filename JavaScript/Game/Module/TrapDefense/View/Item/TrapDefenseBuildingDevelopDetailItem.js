"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.TrapDefenseBuildingUpgradeItem = exports.TrapDefenseBuildingDevelopDetailInfoItem = exports
    .TrapDefenseBuildingDevelopDetailItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    MediaPlayer_1 = require("../../../Common/MediaPlayer"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class TrapDefenseBuildingDevelopDetailItem extends UiPanelBase_1.UiPanelBase {
    constructor(e, t) {
        super(), this.IsInDungeon = e, this.ParentView = t, this.InfoItem = void 0, this.BtnUpgrade = void 0,
            this.BtnSelect = void 0, this.CurData = void 0, this.CanLevelUp = !0, this.gXu = () => {
                var e = {
                    IsInDungeon: this.IsInDungeon,
                    Data: this.CurData
                };
                UiManager_1.UiManager.OpenView("TrapDefenseBuildingDevelopBranchSelectView", e)
            }, this.CXu = () => {
                var e = {
                    IsInDungeon: this.IsInDungeon,
                    Data: this.CurData
                };
                UiManager_1.UiManager.OpenView("TrapDefenseBuildingDevelopPreviewView", e, (e, t) => {
                    this.ParentView.AddChildViewById(t)
                })
            }, this.pXu = () => {
                this.CurData && (this.CanLevelUp ? ControllerHolder_1.ControllerHolder.TrapDefenseController
                    .RequestTrapDefenseDevelopLevelUp(this.CurData.Id) : ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("TrapDefense_Develop_NoEnoughGold"))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.CXu]
        ]
    }
    async OnBeforeStartAsync() {
        this.InfoItem = new TrapDefenseBuildingDevelopDetailInfoItem(!this.IsInDungeon), await this.InfoItem
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.BtnUpgrade = new TrapDefenseBuildingUpgradeItem, await this.BtnUpgrade
            .CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner()), this.BtnUpgrade.OnClickCb = this.pXu, this.BtnSelect =
            new TrapDefenseBuildingBranchSelectBtnItem, this.BtnSelect.OnClickCb = this.gXu, await this
            .BtnSelect.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner()), this.BtnSelect.SetUiActive(!0)
    }
    OnStart() {
        this.GetItem(3)
            ?.SetUIActive(!this.IsInDungeon)
    }
    OnBeforeDestroy() {
        this.InfoItem = void 0, this.BtnUpgrade = void 0, this.BtnSelect = void 0
    }
    UpdateDetail(e) {
        this.CurData = e, this.InfoItem.UpdateDetail(e);
        var t, i = e.GetHasBranch() && e.GetIsUnlock();
        this.IsInDungeon ? (this.CanLevelUp = !1, t = ModelManager_1.ModelManager.TrapDefenseModel
            .DecomposeMachineId(e.Id), this.GetItem(1)
            ?.SetUIActive(i && 0 < t.Branch), i && 0 < t.Branch && this.BtnSelect?.RefreshButton(e)) : (this
            .CanLevelUp = this.BtnUpgrade.RefreshButton(e), this.GetItem(1)
            ?.SetUIActive(i), i && this.BtnSelect?.RefreshButton(e)), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.TrapDefenseBuildingDevelopDetailUpdate, e)
    }
}
exports.TrapDefenseBuildingDevelopDetailItem = TrapDefenseBuildingDevelopDetailItem;
class TrapDefenseBuildingDevelopDetailInfoItem extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.IsNeedResetBtn = e, this.Layout = void 0, this.Data = void 0, this.wNo = void 0, this.hJ =
            ResourceSystem_1.ResourceSystem.InvalidId, this.vXu = () => {
                var e;
                this.IsNeedResetBtn && ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(368))
                    .FunctionMap.set(2, () => {
                        ControllerHolder_1.ControllerHolder.TrapDefenseController
                            .RequestTrapDefenseDevelopResetOne(this.Data.Id)
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
            }, this.W2e = () => {
                return new TrapDefenseBuildingDevelopAttrItem
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIText],
            [5, UE.UIVerticalLayout],
            [6, UE.UIItem],
            [7, UE.UITexture]
        ], this.BtnBindInfo = [
            [2, this.vXu]
        ]
    }
    async OnBeforeStartAsync() {
        2 === Info_1.Info.PlatformType && await this.pah(), this.wNo = new MediaPlayer_1.MediaPlayer(this
            .GetTexture(7))
    }
    OnStart() {
        this.GetButton(2)
            ?.RootUIComp.SetUIActive(this.IsNeedResetBtn), this.Layout = new GenericLayout_1.GenericLayout(this
                .GetVerticalLayout(5), this.W2e)
    }
    OnBeforeDestroy() {
        this.Layout = void 0, this.wNo?.Clear(), this.wNo = void 0, this.X3i()
    }
    async pah() {
        const t = new CustomPromise_1.CustomPromise;
        this.X3i();
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("M_VideoTextureMat_RectClip");
        UE.KuroRenderingRuntimeBPPluginBPLibrary.GetRHIName()
            .includes("Vulkan") ? Log_1.Log.CheckInfo() && Log_1.Log.Info("TextLanguageSearch", 47,
                "[not] switch material to M_VideoTextureMat_RectClip_InvY", ["GetRHIName()", UE
                    .KuroRenderingRuntimeBPPluginBPLibrary.GetRHIName()
                ], ["SupportVulkan()", UE.KuroRenderingRuntimeBPPluginBPLibrary.SupportVulkan()]) : (Log_1.Log
                .CheckInfo() && Log_1.Log.Info("TextLanguageSearch", 47,
                    "switch material to M_VideoTextureMat_RectClip", ["GetRHIName()", UE
                        .KuroRenderingRuntimeBPPluginBPLibrary.GetRHIName()
                    ], ["SupportVulkan()", UE.KuroRenderingRuntimeBPPluginBPLibrary.SupportVulkan()]), this.hJ =
                ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.MaterialInterface, e => {
                    this.GetTexture(7)
                        .SetCustomUIMaterial(e), t.SetResult()
                }, 102, "Ui.TrapDefenseUi"), await t.Promise)
    }
    X3i() {
        this.hJ !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem
            .CancelAsyncLoad(this.hJ), this.hJ = ResourceSystem_1.ResourceSystem.InvalidId)
    }
    UpdateDetail(e) {
        var t = e !== this.Data,
            i = (this.Data = e, this.IsNeedResetBtn && 1 < e.GetLevel()),
            [i, s] = (this.GetButton(2)
                ?.RootUIComp.SetUIActive(i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.GetName()),
                e.GetDesc()),
            [i, s] = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), i, ...s), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(1), "TowerDefense_BuildingLv_Text", e.GetLevel()), e.GetVideo());
        t && this.wNo.PlayVideo(i, s, !0), this.RefreshAttrList(), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.TrapDefenseBuildingDevelopDetailInfoItemUpdate, this.IsNeedResetBtn)
    }
    RefreshAttrList() {
        var e = this.Data.GetAttrItem();
        this.Layout.RefreshByData(e, void 0, !0)
    }
}
exports.TrapDefenseBuildingDevelopDetailInfoItem = TrapDefenseBuildingDevelopDetailInfoItem;
class TrapDefenseBuildingDevelopAttrItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    Refresh(e, t, i) {
        this.Data = e, this.SetTextureByPath(e.Icon, this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(1), e.Name), !0 === e.MultiTxt ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                2), e.Value) : this.GetText(2)
            ?.SetText(String(e.Value))
    }
}
class TrapDefenseBuildingUpgradeItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickCb = void 0, this.Pe = void 0, this.jYe = () => {
            this.OnClickCb && this.OnClickCb()
        }, this.IOe = () => {
            if (!this.Pe.GetIsUnlock()) {
                var e = (this.Pe.IsBuilding ? ModelManager_1.ModelManager.TrapDefenseModel
                        .ViewModelBuildingDevelop.LevelUnlockBuilding : ModelManager_1.ModelManager
                        .TrapDefenseModel.ViewModelBuildingDevelop.LevelUnlockAuxiliary)
                    .get(this.Pe.GetDataType());
                if (!e) return;
                var t = ModelManager_1.ModelManager.TrapDefenseModel.LevelDataFromIdMap.get(e);
                if (!t) return;
                1 === t.Config.ModeType ? ModelManager_1.ModelManager.TrapDefenseModel
                    .OpenViewMainLevelMode(e, t.Config.Difficulty) : ModelManager_1.ModelManager
                    .TrapDefenseModel.OpenViewRougeLevelMode(e)
            }(this.Pe.GetIsMaxLevel(!0) || this.Pe.GetIsMaxLevel(!1)) && (t = {
                TalentFuncType: this.Pe.IsBuilding ? 6 : 7
            }, ModelManager_1.ModelManager.TrapDefenseModel.OpenViewTalentTree(t))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.jYe],
            [6, this.IOe]
        ]
    }
    RefreshButton(e) {
        this.Pe = e;
        var t = void 0 !== ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop
            .CurRecommendLevel,
            i = this.Pe.GetIsUnlock(),
            i = (this.GetButton(6)
                .RootUIComp.SetUIActive(i || !t), e.GetIsMaxLevel(!1)),
            t = e.GetIsMaxLevel(!0) && !i,
            i = (this.GetButton(0)
                ?.RootUIComp.SetUIActive(e.GetIsUnlock() && !e.GetIsMaxLevel(!0)), this.GetItem(3)
                ?.SetUIActive(!e.GetIsUnlock() || t), this.GetItem(4)
                ?.SetUIActive(e.GetIsUnlock() && i), e.GetUpgradeCost());
        return this.GetText(1)
            ?.SetText(String(i)), !e.GetIsUnlock() || e.GetIsMaxLevel(!0) ? (e.GetIsUnlock() ? t && LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(7), "TowerDefense_Building_CurMax_Text") : LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(7), "TowerDefense_Building_BdLock_Text"), !1) : (e = i <=
                ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.RemainPoints, (t = this
                    .GetText(1))
                .SetChangeColor(!e, t.changeColor), (i = this.GetText(2))
                .SetChangeColor(!e, i.changeColor), e)
    }
}
exports.TrapDefenseBuildingUpgradeItem = TrapDefenseBuildingUpgradeItem;
class TrapDefenseBuildingBranchSelectBtnItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickCb = void 0, this.yXu = () => {
            this.OnClickCb && this.OnClickCb()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.yXu]
        ]
    }
    RefreshButton(e) {
        var t = ModelManager_1.ModelManager.TrapDefenseModel.DecomposeMachineId(e.Id),
            t = (this.GetItem(3)
                ?.SetUIActive(0 === t.Branch), this.GetItem(1)
                ?.SetUIActive(0 < t.Branch), 0 < t.Branch ? e.GetBranchDesc() :
                "TowerDefense_Building_BranchSelection_Text"),
            e = e.GetBranchDescArgs();
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t, ...e)
    }
}
//# sourceMappingURL=TrapDefenseBuildingDevelopDetailItem.js.map
