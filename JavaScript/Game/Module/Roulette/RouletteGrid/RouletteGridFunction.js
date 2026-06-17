"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RouletteGridFunction = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RouletteGridBase_1 = require("./RouletteGridBase");
class RouletteGridFunction extends RouletteGridBase_1.RouletteGridBase {
    async Init() {
        let e = !1;
        if (this.IsDataValid()) {
            var t = ModelManager_1.ModelManager.RouletteModel.GetFuncDataByFuncId(this.Data.Id);
            if (!t) return void(this.Data.Id = 0);
            this.Data.Name = t.FuncName;
            var r = ConfigManager_1.ConfigManager.RouletteConfig.GetFuncMenuIconPathByConfig(t);
            r.includes("Atlas") ? (this.IsIconTexture = !1, await this.LoadSpriteIcon(r)) : (this
                    .IsIconTexture = !0, await this.LoadTextureIcon(r)), this.Data.ShowRedDot && void 0 !== t
                .UnlockCondition && (r = ModelManager_1.ModelManager.FunctionModel.GetFunctionItemRedDotName(t
                    .UnlockCondition)) && (e = !0, this.BindRedDot(r))
        }
        e || this.SetRedDotVisible(!1)
    }
    OnSelect(e) {
        e && this.IsDataValid() && ControllerHolder_1.ControllerHolder.RouletteController.FunctionOpenRequest(
            this.Data.Id)
    }
}
exports.RouletteGridFunction = RouletteGridFunction;
//# sourceMappingURL=RouletteGridFunction.js.map
