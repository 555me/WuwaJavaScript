"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlInteractionModeCtrl = void 0;
const InteractionModes_1 = require("./InteractionModes");
class DangoBrawlInteractionModeCtrl
{
    constructor(t, e, o)
    {
        this.Normal = new InteractionModes_1.NormalInteractionMode(t);
        this.Layer = new InteractionModes_1.LayerInteractionMode(t, o, e)
    }
    get Current()
    {
        return this.Layer.IsActive ? this.Layer : this.Normal
    }
}
exports.DangoBrawlInteractionModeCtrl = DangoBrawlInteractionModeCtrl;
//# sourceMappingURL=DangoBrawlInteractionModeCtrl.js.map
