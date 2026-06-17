"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBuildingDevelopPreviewView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    TrapDefenseBuildingDevelopDetailItem_1 = require("./Item/TrapDefenseBuildingDevelopDetailItem"),
    TrapDefenseBuildingDevelopPreviewItem_1 = require("./Item/TrapDefenseBuildingDevelopPreviewItem");
class TrapDefenseBuildingDevelopPreviewView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CaptionItem = void 0, this.ScrollView = void 0, this.LevelLayout = void 0,
            this.BtnUpgrade = void 0, this.ItemList = [], this.CurData = void 0, this.CanLevelUp = !1, this
            .SPe = void 0, this.TXu = () => {
                if (this.CurData) {
                    this.SPe?.StopCurrentSequence(), this.SPe?.PlayLevelSequenceByName("SwitchL");
                    let e = this.ItemList.indexOf(this.CurData);
                    --e < 0 && (e = this.ItemList.length - 1), this.CurData = this.ItemList[e], this
                        .UpdateDetailPanel()
                }
            }, this.bXu = () => {
                if (this.CurData) {
                    this.SPe?.StopCurrentSequence(), this.SPe?.PlayLevelSequenceByName("SwitchR");
                    let e = this.ItemList.indexOf(this.CurData);
                    ++e >= this.ItemList.length && (e = 0), this.CurData = this.ItemList[e], this
                        .UpdateDetailPanel()
                }
            }, this.J2i = () => {
                this.CloseMe()
            }, this.pXu = () => {
                this.CurData && (this.CanLevelUp ? ControllerHolder_1.ControllerHolder.TrapDefenseController
                    .RequestTrapDefenseDevelopLevelUp(this.CurData.Id) : ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("TrapDefense_Develop_NoEnoughGold"))
            }, this.azc = e => {
                e === this.CurData && this.UpdateDetailPanel()
            }, this.k0d = () => {
                this.CanLevelUp = this.BtnUpgrade.RefreshButton(this.CurData)
            }, this.RXu = () => new TrapDefenseBuildingDevelopPreviewItem_1
            .TrapDefenseDevelopPreviewLevelPointItem, this.abi = () =>
            new TrapDefenseBuildingDevelopPreviewItem_1.TrapDefenseDevelopPreviewLevelInfoItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIArtText],
            [5, UE.UIHorizontalLayout],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIScrollViewWithScrollbarComponent],
            [9, UE.UIItem],
            [10, UE.UIButtonComponent],
            [11, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [10, this.TXu],
            [11, this.bXu]
        ]
    }
    async OnBeforeStartAsync() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        var e = this.OpenParam,
            i = e.Data,
            t = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.GetDevelopTabByData(i),
            t = (this.ItemList = t ? t.GetDataList() : [i], this.CurData = i, this.ItemList.length <= 1 && (this
                .GetButton(10)
                ?.RootUIComp.SetUIActive(!1), this.GetButton(11)
                ?.RootUIComp.SetUIActive(!1)), e.IsInDungeon);
        t ? this.GetItem(7)
            .SetUIActive(!1) : (this.BtnUpgrade = new TrapDefenseBuildingDevelopDetailItem_1
                .TrapDefenseBuildingUpgradeItem, await this.BtnUpgrade.CreateThenShowByActorAsync(this.GetItem(
                        7)
                    .GetOwner()), this.BtnUpgrade.OnClickCb = this.pXu)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrapDefenseOnDevelopUpdate, this.azc),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrapDefenseOnBranchUpdate, this.k0d)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseOnDevelopUpdate, this.azc),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseOnBranchUpdate, this.k0d)
    }
    OnStart() {
        this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.CaptionItem
            .SetCloseCallBack(this.J2i), this.LevelLayout = new GenericLayout_1.GenericLayout(this
                .GetHorizontalLayout(5), this.RXu), this.ScrollView = new GenericScrollViewNew_1
            .GenericScrollViewNew(this.GetScrollViewWithScrollbar(8), this.abi)
    }
    OnBeforeShow() {
        this.UpdateDetailPanel()
    }
    OnBeforeDestroy() {
        this.CaptionItem = void 0, this.ScrollView = void 0, this.LevelLayout = void 0, this.BtnUpgrade = void 0
    }
    UpdateDetailPanel() {
        if (this.CurData) {
            var e = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.GetDevelopTabByData(
                this.CurData);
            e && (e.TempSelectedData = this.CurData), this.GetItem(3)
                ?.SetUIActive(this.CurData.GetIsUnlock()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2),
                    this.CurData.GetName()), this.SetTextureByPath(this.CurData.GetIconPath(), this.GetTexture(
                    1));
            const n = this.CurData.GetLevel();
            this.GetArtText(4)
                ?.SetText(10 <= n ? "" + n : "0" + n);
            var i = this.CurData.GetMaxLevel(),
                t = [],
                s = [],
                h = ModelManager_1.ModelManager.TrapDefenseModel.DecomposeMachineId(this.CurData.Id);
            for (let e = 1; e <= i; e++) {
                t.push(e <= n);
                var r = {
                        MachineType: h.MachineType,
                        DataType: h.DataType,
                        Level: e,
                        Branch: 0
                    },
                    r = ModelManager_1.ModelManager.TrapDefenseModel.ComposeMachineId(r),
                    r = {
                        Id: e === n ? this.CurData.Id : r,
                        IsCurLevel: e === n && this.CurData.GetIsUnlock()
                    };
                s.push(r)
            }
            this.LevelLayout.RefreshByData(t, void 0, !0), this.ScrollView.RefreshByData(s, () => {
                    var e = this.ScrollView.GetItemByIndex(n - 1);
                    this.ScrollView.ScrollTo(e)
                }, !0), this.CanLevelUp = this.BtnUpgrade.RefreshButton(this.CurData), EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.TrapDefenseBuildingPreviewSelectUpdate, this.CurData)
        }
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if (!(e.length <= 0) && "MachineUpgradePreview" === e[0]) {
            if (e.length < 2) return;
            e = parseInt(e[1]);
            if (e < 0 || e >= (this.ScrollView?.GetGenericLayout()
                    ?.GetDatas()
                    .length ?? 0)) return;
            e = this.ScrollView?.GetItemByIndex(e);
            if (e) return this.ScrollView?.ScrollTo(e), [e, e]
        }
    }
}
exports.TrapDefenseBuildingDevelopPreviewView = TrapDefenseBuildingDevelopPreviewView;
//# sourceMappingURL=TrapDefenseBuildingDevelopPreviewView.js.map
