"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.longPressButtonStyles = void 0;
const LongPressInteractRestrictCoreFix_1 = require("../LongPressInteractRestrictCoreFix");
LongPressInteractRestrictSwordRider_1 = require("../LongPressInteractRestrictSwordRider");
InteractionLongPressButtonCoreFix_1 = require("./InteractionLongPressButtonCoreFix");
InteractionLongPressButtonSwordRider_1 = require("./InteractionLongPressButtonSwordRider");
exports.longPressButtonStyles = new Map([["SwordRiderInteract",
{
    ResourceId: "UiItem_InteractLongPressButton",
    Create: () => new InteractionLongPressButtonSwordRider_1.InteractionLongPressButtonSwordRider,
    CreateRestriction: () => new LongPressInteractRestrictSwordRider_1.SwordRiderLongPressRestriction
}], ["CoreFixInteract",
{
    ResourceId: "UiItem_TxtBtnLongPress",
    Create: () => new InteractionLongPressButtonCoreFix_1.InteractionLongPressButtonCoreFix,
    CreateRestriction: () => new LongPressInteractRestrictCoreFix_1.CoreFixLongPressRestriction
}]]);
//# sourceMappingURL=InteractionLongPressButtonDefine.js.map
