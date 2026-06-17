"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorParkourGameRankItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class MotorParkourGameRankItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    Refresh(e, r, t) {
        var t = t + 1,
            t = ConfigManager_1.ConfigManager.MotorParkourConfig.GetMotorParkourRankById(t);
        this.SetSpriteByPath(t.SpriteNum, this.GetSprite(0), !1), this.GetText(2)
            ?.SetText(e.ShowTimeString), e.IsOwn ? (t = ModelManager_1.ModelManager.FunctionModel
                .GetPlayerName(), this.GetText(1)
                ?.SetText(t)) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Name)
    }
}
exports.MotorParkourGameRankItem = MotorParkourGameRankItem;
//# sourceMappingURL=MotorParkourGameRankItem.js.map
