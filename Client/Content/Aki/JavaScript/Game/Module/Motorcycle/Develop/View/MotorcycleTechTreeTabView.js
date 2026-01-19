"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeTabView = void 0;
const UE = require("ue"),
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
    MotorcycleTechTreeInfoPanel_1 = require("./MotorcycleTechTreeInfoPanel");
class MotorcycleTechTreeTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.Ivt = void 0, this.jcf = void 0, this.$cf = void 0, this.Wcf = void 0, this.Qcf = void 0, this.ja_ = void 0, this.Kcf = [], this.LSc = void 0, this.ebl = void 0, this.Xcf = void 0, this.Hcf = 0, this.V6f = !1, this.Ycf = () => {
            this.Ajd(!1), this.zcf()
        }, this.Ncf = () => {
            var e = new MotorcycleTechTreeNodeListItem_1.MotorcycleTechTreeNodeListItem;
            return e.OnAfterRefreshOneNode = this.gVd, e
        }, this.Fcf = (e, t) => new MotorcycleTreeTypeTabItem_1.MotorcycleTreeTypeTabItem, this.gVd = e => {
            e && (e.OnClickToggleBack = this.Djd, this.Kcf.push(e))
        }, this.Djd = (e, t) => {
            this.ebl && this.ebl.SetToggleState(0), this.ebl = t, this.ebl.SetToggleState(1), this.Xcf = e, new UiAsyncTask_1.UiAsyncTask("UpdateNodeInfoPanel", async () => {
                await this.LSc.RefreshAsync(e), this.UiViewSequence.HasSequenceNameInPlaying("Start") || this.LSc.PlayChangeTween()
            }).Run()
        }, this.pqe = e => {
            this.H6f(e)
        }, this.edf = () => {
            ControllerHolder_1.ControllerHolder.MotorcycleDevelopController.RequestMotorTechTreeSwitch(this.Hcf)
        }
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
            [8, this.edf]
        ]
    }
    async OnBeforeStartAsync() {
        this.Ivt = new TabComponent_1.TabComponent(this.GetHorizontalLayout(10).RootUIComp, this.Fcf, this.pqe, this.GetItem(11)), this.jcf = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5), this.Ncf), this.$cf = new MotorcycleTechTreeComNodeItem_1.MotorcycleTechTreeComNodeItem, this.Wcf = new MotorcycleTechTreeComNodeItem_1.MotorcycleTechTreeComNodeItem, this.Qcf = new MotorcycleTechTreeComNodeItem_1.MotorcycleTechTreeComNodeItem, this.ja_ = new MotorcycleTechTreeFirstNodeItem_1.MotorcycleTechTreeFirstNodeItem, this.LSc = new MotorcycleTechTreeInfoPanel_1.MotorcycleTechTreeInfoPanel;
        var e = [this.$cf.CreateThenShowByActorAsync(this.GetItem(1).GetOwner()), this.Wcf.CreateThenShowByActorAsync(this.GetItem(2).GetOwner()), this.Qcf.CreateThenShowByActorAsync(this.GetItem(3).GetOwner()), this.ja_.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()), this.LSc.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())];
        this.Hcf = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurTreeType(), await Promise.all(e), this.$cf.OnClickToggleBack = this.Djd, this.Wcf.OnClickToggleBack = this.Djd, this.Qcf.OnClickToggleBack = this.Djd, this.ja_.OnClickToggleBack = this.Djd, await this.Gcf()
    }
    OnBeforeShow() {
        0 === this.Hcf && (this.Hcf = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurTreeType()), this.V6f && (this.Ajd(!0), this.zcf())
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDevelopTechTreeUpdate, this.Ycf)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDevelopTechTreeUpdate, this.Ycf)
    }
    OnBeforeHide() {
        this.V6f = !0
    }
    async Ajd(e) {
        var t = [],
            i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(this.ja_.Node.NodeId);
        t.push(this.ja_.RefreshNodeAsyncByData(i)), i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(this.$cf.Node.NodeId), t.push(this.$cf.RefreshNodeAsyncByData(i)), i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(this.Wcf.Node.NodeId), t.push(this.Wcf.RefreshNodeAsyncByData(i)), i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(this.Qcf.Node.NodeId), t.push(this.Qcf.RefreshNodeAsyncByData(i)), await Promise.all(t);
        for (const s of this.Kcf) i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(s.Node.NodeId), s.RefreshNodeData(i, e);
        await this.LSc.RefreshAsync(this.Xcf)
    }
    async Gcf() {
        var e, t, i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetActivatedTreeTypeList();
        const s = [];
        i.forEach(e => {
            var t = new MotorcycleTreeTypeTabItem_1.MotorcycleTreeTypeTabItemData,
                i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurTreeType() === e;
            t.IsFinish = i, t.TreeType = e, s.push(t)
        }), await this.Ivt.RefreshTabItemAsync(s);
        for ([e, t] of this.Ivt.GetTabItemMap()) t.BindRedDot("MotorcycleTreeTypeTechTab", s[e].TreeType);
        let r = 0;
        for (let e = 0; e < s.length; e++)
            if (s[e].TreeType === this.Hcf) {
                r = e;
                break
            } this.Ivt.SelectToggleByIndex(r, !0, !1), await this.H6f(r)
    }
    async H6f(e) {
        var t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetActivatedTreeTypeList(),
            t = (this.Hcf = t[e], this.Kcf = [], this.Jcf(), this.zcf(), await this.Zcf(), ModelManager_1.ModelManager.MotorcycleDevelopModel.RedDotHasNewTechTree(this.Hcf));
        t && (ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateTechTreeNewUnlocked(this.Hcf, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopTreeTypeRedDotUpdate))
    }
    zcf() {
        var e = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurTreeType() === this.Hcf;
        this.GetItem(7).SetUIActive(!e), this.GetItem(9).SetUIActive(e)
    }
    Jcf() {
        var e;
        ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurTreeType() !== this.Hcf && (ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateSelectedTreeType(this.Hcf), e = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(this.Hcf)) && (e = {
            Currency: [e.TpItemId]
        }, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDevelopRootUpdate, e))
    }
    async Zcf() {
        var e = [],
            t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCommonTechNodeIdList(this.Hcf),
            t = ((i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(t[0])) && e.push(this.$cf.RefreshNodeAsyncByData(i)), (i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(t[1])) && e.push(this.Qcf.RefreshNodeAsyncByData(i)), (i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(t[2])) && e.push(this.Wcf.RefreshNodeAsyncByData(i)), ModelManager_1.ModelManager.MotorcycleDevelopModel.FindTechNodeIdByCoord([0, 0], this.Hcf)),
            i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(t),
            t = (e.push(this.ja_.RefreshNodeAsyncByData(i)), await Promise.all(e), ModelManager_1.ModelManager.MotorcycleDevelopModel.GetExclusiveNodeParamList(this.Hcf));
        await this.jcf.RefreshByDataAsync(t), this.ja_.SelectNode()
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        if ("ComNode" === t[0]) {
            let e = void 0;
            switch (Number(t[1])) {
                case 0:
                    e = this.$cf;
                    break;
                case 1:
                    e = this.Wcf;
                    break;
                case 2:
                    e = this.Qcf
            }
            if (e) return (t = e.GetRootItem()) ? [t, t] : void 0
        }
    }
}
exports.MotorcycleTechTreeTabView = MotorcycleTechTreeTabView;
//# sourceMappingURL=MotorcycleTechTreeTabView.js.map