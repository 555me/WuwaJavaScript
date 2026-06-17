"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchUiItemBaseComponent = void 0;
const FloroRanchEntityComponentBase_1 = require("./FloroRanchEntityComponentBase");
class FloroRanchUiItemBaseComponent extends FloroRanchEntityComponentBase_1.FloroRanchEntityComponentBase
{

    constructor()
    {

        super(...arguments);
        this.xdd = !1
    }
    async ShowUiItem()
    {}
    async HideUiItem()
    {}
    Pause()
    {}
    Resume()
    {}
    Exit()
    {}
    OnExit()
    {

        this.xdd = !0
    }
    CheckIsExit()
    {

        return this.xdd
    }
    async MoveToTarget(n)
    {}
    async MoveToOriginalPosition()
    {}
    async PlayEatAnim()
    {}
    async PlayBeEatAnim()
    {}
    async PlaySacrificeAnim()
    {}
    async PlayFusionHideAnim()
    {}
    async PlayFusionShowAnim()
    {}
    async PlayEvolveUpAnim()
    {}
    async PlaySkillAnim()
    {}
    async PlayLevelUpAnim()
    {}
    PlayVideo()
    {}
}
exports.FloroRanchUiItemBaseComponent = FloroRanchUiItemBaseComponent;
//# sourceMappingURL=FloroRanchUiItemBaseComponent.js.map
