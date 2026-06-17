"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchChangePointActionData = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager"),
    FloroRanchActionBase_1 = require("./FloroRanchActionBase");
class FloroRanchChangePointActionData extends FloroRanchActionBase_1.FloroRanchActionDataBase {
    constructor(o) {
        super(o), this.Fre = void 0, this.Fre = o.L$u
    }
    async OnExecute() {
        if (this.IsIgnoreCasterAnim || await this.CasterEntity.GetUiItemComponent()
            .PlayNormalAnim(), await this.WaitIfPause(), !this.IsExit()) {
            var o = [],
                a = [];
            for (const t of this.Fre.hxs) a.push(ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetEntity(t
                .Tru));
            for (const e of a) o.push(e.GetUiItemComponent()
                .PlayHideAnim());
            if (await Promise.all(o), await this.WaitIfPause(), !this.IsExit()) {
                ModelManager_1.ModelManager.FloroRanchGamePlayModel.RefreshEntityList(this.Fre.hxs), o.length =
                    0;
                for (const i of a) o.push(i.GetUiItemComponent()
                    .PlayShowAnim());
                await Promise.all(o)
            }
        }
    }
}
exports.FloroRanchChangePointActionData = FloroRanchChangePointActionData;
//# sourceMappingURL=FloroRanchChangePointActionData.js.map
