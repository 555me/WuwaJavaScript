"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CommonTouchUiEdit = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class CommonTouchUiEdit
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {

        return this.id()
    }
    get EditGroup()
    {

        return this.editgroup()
    }
    get PanelResId()
    {

        return this.panelresid()
    }
    get SubPanelIndex()
    {

        return this.subpanelindex()
    }
    get ItemIndex()
    {

        return this.itemindex()
    }
    get Name()
    {

        return this.name()
    }
    get SourceSize()
    {

        return this.sourcesize()
    }
    get SourceAlpha()
    {

        return this.sourcealpha()
    }
    get SourceOffsetX()
    {

        return this.sourceoffsetx()
    }
    get SourceOffsetY()
    {

        return this.sourceoffsety()
    }
    get SourceHierarchyIndex()
    {

        return this.sourcehierarchyindex()
    }
    get IsCheckOverlap()
    {

        return this.ischeckoverlap()
    }
    get IsDefaultSelected()
    {

        return this.isdefaultselected()
    }
    get Editable()
    {

        return this.editable()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsCommonTouchUiEdit(t, e)
    {

        return (e || new CommonTouchUiEdit).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    editgroup()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    panelresid(t)
    {

        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    subpanelindex()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : -1
    }
    itemindex()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    sourcesize()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    sourcealpha()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    sourceoffsetx()
    {

        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    sourceoffsety()
    {

        var t = this.J7.__offset(this.z7, 22);
        return t ? this.J7.readFloat32(this.z7 + t) : 0
    }
    sourcehierarchyindex()
    {

        var t = this.J7.__offset(this.z7, 24);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    ischeckoverlap()
    {

        var t = this.J7.__offset(this.z7, 26);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
    isdefaultselected()
    {

        var t = this.J7.__offset(this.z7, 28);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    editable()
    {

        var t = this.J7.__offset(this.z7, 30);
        return !t || !!this.J7.readInt8(this.z7 + t)
    }
}
exports.CommonTouchUiEdit = CommonTouchUiEdit;
//# sourceMappingURL=CommonTouchUiEdit.js.map
