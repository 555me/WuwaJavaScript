"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BattleEntranceRoleButton = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
BattleEntranceButton_1 = require("./BattleEntranceButton");
class BattleEntranceRoleButton extends BattleEntranceButton_1.BattleEntranceButton
{

    OnRegisterComponent()
    {

        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([2, UE.UISprite])
    }
    Initialize(e)
    {

        super.Initialize(e);
        this.Zkp()
    }
    Zkp()
    {

        var e;
        10001 === this.FunctionType && (e = ConfigManager_1.ConfigManager.FunctionConfig.GetFightIconResonancePath(); this.SetSpriteByPath(e; this.GetSprite(2), !0))
    }
}
exports.BattleEntranceRoleButton = BattleEntranceRoleButton;
//# sourceMappingURL=BattleEntranceRoleButton.js.map
