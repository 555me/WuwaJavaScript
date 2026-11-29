"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HONAMI_SCAN_MARK_ITEM_ID = exports.allFloorShowMarkTypeSet = exports.permanentShowInGravityLayerTypeSet = exports.canOutOfBoundUpdateTypeSet = exports.permanentUpdateTypeSet = exports.CreateMarkViewParams = void 0;
class CreateMarkViewParams
{
    constructor()
    {
        this.MapType = 2;
        this.MarkScale = 1;
        this.ViewParent = void 0
    }
}
exports.CreateMarkViewParams = CreateMarkViewParams;
exports.permanentUpdateTypeSet = new Set([11, 22, 17, 31, 52]);
exports.canOutOfBoundUpdateTypeSet = new Set([11]);
exports.permanentShowInGravityLayerTypeSet = new Set([11, 22, 23, 17, 18, 16, 21]);
exports.allFloorShowMarkTypeSet = new Set([9, 16, 17]);
exports.HONAMI_SCAN_MARK_ITEM_ID = 157012;
//# sourceMappingURL=MarkDefine.js.map
