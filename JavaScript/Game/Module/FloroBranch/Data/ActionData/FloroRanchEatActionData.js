"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchEatActionData = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FloroRanchActionBase_1 = require("./FloroRanchActionBase");
class FloroRanchEatActionData extends FloroRanchActionBase_1.FloroRanchActionDataBase {
    constructor(o) {
        super(o), this.aCu = void 0, this.aCu = o.xSu
    }
    async OnExecute() {
        if (await this.CasterEntity.GetUiItemComponent()
            .PlayEatAnim(), await this.WaitIfPause(), !this.IsExit()) {
            var o = [];
            for (const r of this.aCu.llu)
                if (r.nKn !== Protocol_1.Aki.Protocol.VSu.Proto_UnitOpRemove) Log_1.Log.CheckError() && Log_1
                    .Log.Error("FloroRanchGamePlay", 58, "吞噬只能移除实体", ["data", r]);
                else {
                    var e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetEntity(r.hxs.Tru),
                        a = e.GetUiItemComponent();
                    if (!a) return;
                    ModelManager_1.ModelManager.FloroRanchGamePlayModel.RemoveOwnEntityData(e), o.push(a
                        .PlayBeEatAnim())
                } await Promise.all(o)
        }
    }
}
exports.FloroRanchEatActionData = FloroRanchEatActionData;
//# sourceMappingURL=FloroRanchEatActionData.js.map
