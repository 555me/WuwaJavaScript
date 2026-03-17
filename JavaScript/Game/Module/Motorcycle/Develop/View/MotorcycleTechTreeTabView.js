"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeTabView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    TabComponent_1 = require("../../../Common/TabComponent/TabComponent"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    MotorcycleTechTreeComNodeItem_1 = require("../Item/MotorcycleTechTreeComNodeItem"),
    MotorcycleTechTreeFirstNodeItem_1 = require("../Item/MotorcycleTechTreeFirstNodeItem"),
    MotorcycleTechTreeNodeListItem_1 = require("../Item/MotorcycleTechTreeNodeListItem"),
    MotorcycleTreeTypeTabItem_1 = require("../TabItem/MotorcycleTreeTypeTabItem"),
    MotorcycleTechTreeInfoPanel_1 = require("./MotorcycleTechTreeInfoPanel"),
    MotorcycleUiModelUtil_1 = require("../../Model/MotorcycleUiModelUtil");
class MotorcycleTechTreeTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.Ivt = void 0, this.rff = void 0, this.nff = void 0, this.sff = void 0, this.aff = void 0, this.ja_ = void 0, this.hff = [], this.LSc = void 0, this.ebl = void 0, this.lff = void 0, this.tff = 0, this.oPg = !0, this.DXf = !1, this._ff = e => {
            this.cff(), e ? this.Ajd(!1) : (this.nPg(), this.uff())
        }, this.Zmf = () => {
            var e = new MotorcycleTechTreeNodeListItem_1.MotorcycleTechTreeNodeListItem;
            return e.OnAfterRefreshOneNode = this.gVd, e
        }, this.Jmf = (e, t) => new MotorcycleTreeTypeTabItem_1.MotorcycleTreeTypeTabItem, this.gVd = e => {
            e && (e.OnClickToggleBack = this.Djd, this.hff.push(e))
        }, this.Djd = (e, t) => {
            this.ebl && this.ebl.SetToggleState(0), this.ebl = t, this.ebl.SetToggleState(1), this.lff = e, new UiAsyncTask_1.UiAsyncTask("UpdateNodeInfoPanel", async () => {
                await this.LSc.RefreshAsync(e), this.DXf && this.LSc.PlayChangeTween()
            }).Run()
        }, this.pqe = e => {
            this.oPg || this.aJf(e)
        }, this.mff = () => {
            this.VAg ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorBike_TechTree_ChangeFail_Time") : this.NAg || ControllerHolder_1.ControllerHolder.MotorcycleDevelopController.RequestMotorTechTreeSwitch(this.tff, () => {
                var e = CommonParamById_1.configCommonParamById.GetIntConfig("SwitchMotorTechTreeCD");
                e && ModelManager_1.ModelManager.MotorcycleDevelopModel.StartSwitchTechTreeLockTimer(e)
            })
        }
    }
    get VAg() {
        return ModelManager_1.ModelManager.MotorcycleDevelopModel.IsSwitchTechTreeTimeLocked()
    }
    get NAg() {
        return ModelManager_1.ModelManager.MotorcycleDevelopModel.IsSwitchTechTreePlayerLocked()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIHorizontalLayout],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem],
            [10, UE.UIHorizontalLayout],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [8, this.mff]
        ]
    }
    async OnBeforeStartAsync() {
        this.Ivt = new TabComponent_1.TabComponent(this.GetHorizontalLayout(10).RootUIComp, this.Jmf, this.pqe, this.GetItem(11)), this.rff = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5), this.Zmf), this.nff = new MotorcycleTechTreeComNodeItem_1.MotorcycleTechTreeComNodeItem, this.sff = new MotorcycleTechTreeComNodeItem_1.MotorcycleTechTreeComNodeItem, this.aff = new MotorcycleTechTreeComNodeItem_1.MotorcycleTechTreeComNodeItem, this.ja_ = new MotorcycleTechTreeFirstNodeItem_1.MotorcycleTechTreeFirstNodeItem, this.LSc = new MotorcycleTechTreeInfoPanel_1.MotorcycleTechTreeInfoPanel;
        var e = [this.nff.CreateThenShowByActorAsync(this.GetItem(1).GetOwner()), this.sff.CreateThenShowByActorAsync(this.GetItem(2).GetOwner()), this.aff.CreateThenShowByActorAsync(this.GetItem(3).GetOwner()), this.ja_.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()), this.LSc.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())];
        await Promise.all(e), this.nff.OnClickToggleBack = this.Djd, this.sff.OnClickToggleBack = this.Djd, this.aff.OnClickToggleBack = this.Djd, this.ja_.OnClickToggleBack = this.Djd
    }
    OnBeforeShow() {
        this.tff = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetSelectedTreeType(), 0 === this.tff && (this.tff = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurTreeType()), this.zmf(), MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotorLoadingIcon(!1)
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDevelopTechTreeUpdate, this._ff)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDevelopTechTreeUpdate, this._ff)
    }
    OnBeforeHide() {
        this.DXf = !1
    }
    async Ajd(e) {
        var t = [],
            i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(this.ja_.Node.NodeId);
        t.push(this.ja_.RefreshNodeAsyncByData(i)), i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(this.nff.Node.NodeId), t.push(this.nff.RefreshNodeAsyncByData(i)), i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(this.sff.Node.NodeId), t.push(this.sff.RefreshNodeAsyncByData(i)), i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(this.aff.Node.NodeId), t.push(this.aff.RefreshNodeAsyncByData(i)), await Promise.all(t);
        for (const r of this.hff) i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(r.Node.NodeId), r.RefreshNodeData(i), e && r.PlayNodeSequence();
        await this.LSc.RefreshAsync(this.lff)
    }
    async nPg() {
        var e = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetActivatedTreeTypeList();
        const r = [];
        e.forEach(e => {
            var t = new MotorcycleTreeTypeTabItem_1.MotorcycleTreeTypeTabItemData,
                i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurTreeType() === e;
            t.IsFinish = i, t.TreeType = e, r.push(t)
        }), await this.Ivt.RefreshTabItemAsync(r, !1)
    }
    async zmf() {
        var e, t, i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetActivatedTreeTypeList();
        const r = [];
        i.forEach(e => {
            var t = new MotorcycleTreeTypeTabItem_1.MotorcycleTreeTypeTabItemData,
                i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurTreeType() === e;
            t.IsFinish = i, t.TreeType = e, r.push(t)
        }), await this.Ivt.RefreshTabItemAsync(r);
        for ([e, t] of this.Ivt.GetTabItemMap()) t.BindRedDot("MotorcycleTreeTypeTechTab", r[e].TreeType), t.BindNewRedDot("MotorcycleTreeTypeTechTabNew", r[e].TreeType);
        let o = 0;
        for (let e = 0; e < r.length; e++)
            if (r[e].TreeType === this.tff) {
                o = e;
                break
            } this.Ivt.SelectToggleByIndex(o, !0), this.oPg && await this.aJf(o)
    }
    async aJf(e) {
        var t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetActivatedTreeTypeList(),
            t = (this.tff = t[e], this.hff = [], this.uff(), this.cff(), await this.dff(), this.oPg = !1, ModelManager_1.ModelManager.MotorcycleDevelopModel.RedDotHasNewTechTree(this.tff));
        t && (ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateTechTreeNewUnlocked(this.tff, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopTreeTypeRedDotUpdate))
    }
    uff() {
        var e = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurTreeType() === this.tff;
        this.GetItem(7).SetUIActive(!e), this.GetItem(9).SetUIActive(e)
    }
    cff() {
        var e;
        ModelManager_1.ModelManager.MotorcycleDevelopModel.IsAllNodeMaxLevel(this.tff) ? (e = {
            Currency: []
        }, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopRootUpdate, e)) : (ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateSelectedTreeType(this.tff), (e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(this.tff)) && (e = {
            Currency: [e.TpItemId]
        }, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopRootUpdate, e)))
    }
    async dff() {
        var e = [],
            t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCommonTechNodeIdList(this.tff),
            t = ((i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(t[0])) && e.push(this.nff.RefreshNodeAsyncByData(i)), (i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(t[1])) && e.push(this.aff.RefreshNodeAsyncByData(i)), (i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(t[2])) && e.push(this.sff.RefreshNodeAsyncByData(i)), ModelManager_1.ModelManager.MotorcycleDevelopModel.FindTechNodeIdByCoord([0, 0], this.tff)),
            i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(t),
            t = (e.push(this.ja_.RefreshNodeAsyncByData(i)), await Promise.all(e), ModelManager_1.ModelManager.MotorcycleDevelopModel.GetExclusiveNodeParamList(this.tff));
        await this.rff.RefreshByDataAsync(t), this.ja_.SelectNode()
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        var i, e = t[0];
        if ("ComNode" === e) {
            let e = void 0;
            switch (Number(t[1])) {
                case 0:
                    e = this.nff;
                    break;
                case 1:
                    e = this.sff;
                    break;
                case 2:
                    e = this.aff
            }
            if (e) return (i = e.GetRootItem()) ? [i, i] : void 0
        }
        if ("moto_skill_tab" === e) return i = Number(t[1]), (e = (this.Ivt?.GetTabItemByIndex(i))?.GetRootItem()) ? [e, e] : void 0
    }
}
exports.MotorcycleTechTreeTabView = MotorcycleTechTreeTabView;
//# sourceMappingURL=MotorcycleTechTreeTabView.js.map