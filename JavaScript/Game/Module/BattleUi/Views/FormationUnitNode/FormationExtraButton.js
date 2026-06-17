"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FormationExtraButton = void 0;
const BattleChildView_1 = require("../BattleChildView/BattleChildView");
class FormationExtraButton extends BattleChildView_1.BattleChildView
{

    constructor()
    {

        super(...arguments);
        this.Handle = void 0
    }
    InitHandle(t)
    {

        this.Handle = t
    }
    SetVisible(t)
    {

        this.SetActive(t);
        this.Handle?.SetNodeVisible(t)
    }
    Tick(t)
    {}
}
exports.FormationExtraButton = FormationExtraButton;
//# sourceMappingURL=FormationExtraButton.js.map
