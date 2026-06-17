"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleFavorViewComponentBase = void 0;
const UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
class RoleFavorViewComponentBase extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.ContentData = void 0;
        this.IsActive = !1
    }
    SetData(e; t = !0)
    {

        this.ContentData = e;
        this.IsActive = t;
        this.OnSetData(e), t && this.OnRefreshView();
        this.SetComponentActive(t)
    }
    OnSetData(e)
    {}
    OnRefreshView()
    {}
    SetComponentActive(e)
    {

        this.IsActive = e;
        this.RootItem && this.RootItem.SetUIActive(e)
    }
    GetContentData()
    {

        return this.ContentData
    }
    OnBeforeDestroy()
    {

        this.ContentData = void 0;
        this.IsActive = !1
    }
}
exports.RoleFavorViewComponentBase = RoleFavorViewComponentBase;
//# sourceMappingURL=RoleFavorViewComponentBase.js.map
