"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchEntityActionData = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FloroRanchAsyncActionBase_1 = require("./FloroRanchAsyncActionBase");
class FloroRanchEntityActionData extends FloroRanchAsyncActionBase_1.FloroRanchAsyncActionBase {
    constructor(t, a) {
        super(), this.EntityData = void 0, this.OperateType = void 0, this.OperateType = t, this.EntityData = a
    }
    async OnExecute() {
        this.OperateType === Protocol_1.Aki.Protocol.VSu.Proto_UnitOpAdd ? await this.AddEntityAction() : this
            .OperateType === Protocol_1.Aki.Protocol.VSu.Proto_UnitOpRemove ? await this.RemoveEntityAction() :
            this.OperateType === Protocol_1.Aki.Protocol.VSu.Proto_UnitReplace ? await this
            .ReplaceEntityAction() : await this.ChangeEntityAction()
    }
    async AddEntityAction() {
        var t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.AddEntity(this.EntityData),
            a = t.GetUiItemComponent();
        a && 0 <= t.CheckGetComponent(0)
            .Point && await a.PlayShowAnim()
    }
    async RemoveEntityAction() {
        var t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetEntity(this.EntityData.Tru),
            t = (ModelManager_1.ModelManager.FloroRanchGamePlayModel.RemoveOwnEntityData(t), t
                .GetUiItemComponent());
        t && await t.PlayHideAnim()
    }
    async ChangeEntityAction() {
        var t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetEntity(this.EntityData.Tru);
        t.RefreshEntityData(this.EntityData), await t.GetUiItemComponent()
            .PlayShowAnim()
    }
    async ReplaceEntityAction() {
        var t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetEntity(this.EntityData.Tru);
        await t.GetUiItemComponent()
            .PlayHideAnim(), t.RefreshEntityData(this.EntityData), await t.GetUiItemComponent()
            .PlayShowAnim()
    }
}
exports.FloroRanchEntityActionData = FloroRanchEntityActionData;
//# sourceMappingURL=FloroRanchEntityActionData.js.map
