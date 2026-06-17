"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ItemMotorPreview = void 0;
class ItemMotorPreview
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get ItemId()
    {

        return this.itemid()
    }
    get PreviewId()
    {

        return this.previewid()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsItemMotorPreview(t, e)
    {

        return (e || new ItemMotorPreview).__init(t.readInt32(t.position()) + t.position(), t)
    }
    itemid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    previewid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.ItemMotorPreview = ItemMotorPreview;
//# sourceMappingURL=ItemMotorPreview.js.map
