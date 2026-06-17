"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorParkourRankItem = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class MotorParkourRankItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIText]
        ]
    }
    Refresh(e, r, i) {
        var i = i + 1,
            i = ConfigManager_1.ConfigManager.MotorParkourConfig.GetMotorParkourRankById(i),
            i = (this.SetSpriteByPath(i.SpriteNum, this.GetSprite(0), !1), this.SetSpriteByPath(i.SpriteBg, this
                .GetSprite(1), !1), TimeUtil_1.TimeUtil.GetRemainTimeDataFormat5(e.Time * TimeUtil_1
                .TimeUtil.Millisecond));
        this.GetText(3)
            ?.SetText(i), e.IsOwn ? (i = ModelManager_1.ModelManager.FunctionModel.GetPlayerName(), this
                .GetText(2)
                ?.SetText(i)) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.Name)
    }
}
exports.MotorParkourRankItem = MotorParkourRankItem;
//# sourceMappingURL=MotorParkourRankItem.js.map
