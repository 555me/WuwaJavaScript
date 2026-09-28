"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ViewHotKeyHandleFactory = void 0;
const ViewHotKeyHandle_1 = require("../ViewHotKeyHandle");
ViewHotKeyHandleBackpackView_1 = require("./ViewHotKeyHandleBackpackView");
ViewHotKeyHandleFormation_1 = require("./ViewHotKeyHandleFormation");
ViewHotKeyHandleFunctionMenu_1 = require("./ViewHotKeyHandleFunctionMenu");
ViewHotKeyHandleMapView_1 = require("./ViewHotKeyHandleMapView");
ViewHotKeyHandleQuestView_1 = require("./ViewHotKeyHandleQuestView");
ViewHotKeyHandleRoleRootView_1 = require("./ViewHotKeyHandleRoleRootView");
ViewHotKeyHandleRoulette_1 = require("./ViewHotKeyHandleRoulette");
ViewHotKeyHandleTrapDefenseRoulette_1 = require("./ViewHotKeyHandleTrapDefenseRoulette");
class ViewHotKeyHandleFactory
{
    static CreateViewHotKeyHandle(e, t)
    {
        return new(this.CJa.get(t) ?? ViewHotKeyHandle_1.ViewHotKeyHandle)(e)
    }
}(exports.ViewHotKeyHandleFactory = ViewHotKeyHandleFactory).CJa = new Map([["ViewHotKeyHandle", ViewHotKeyHandle_1.ViewHotKeyHandle], ["ViewHotKeyHandleRoulette", ViewHotKeyHandleRoulette_1.ViewHotKeyHandleRoulette], ["ViewHotKeyHandleFunctionMenu", ViewHotKeyHandleFunctionMenu_1.ViewHotKeyHandleFunctionMenu], ["ViewHotKeyHandleMapView", ViewHotKeyHandleMapView_1.ViewHotKeyHandleMapView], ["ViewHotKeyHandleRoleRootView", ViewHotKeyHandleRoleRootView_1.ViewHotKeyHandleRoleRootView], ["ViewHotKeyHandleTrapDefenseRoulette", ViewHotKeyHandleTrapDefenseRoulette_1.ViewHotKeyHandleTrapDefenseRoulette], ["ViewHotKeyHandleBackpackView", ViewHotKeyHandleBackpackView_1.ViewHotKeyHandleBackpackView], ["ViewHotKeyHandleQuestView", ViewHotKeyHandleQuestView_1.ViewHotKeyHandleQuestView], ["ViewHotKeyHandleFormation", ViewHotKeyHandleFormation_1.ViewHotKeyHandleFormation]]);
//# sourceMappingURL=ViewHotKeyHandleDefine.js.map
