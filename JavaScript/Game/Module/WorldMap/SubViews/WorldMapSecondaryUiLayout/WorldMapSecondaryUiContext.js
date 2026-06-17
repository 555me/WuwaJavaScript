"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WorldMapSecondaryUiContext = void 0;
class WorldMapSecondaryUiContext
{

    constructor()
    {

        this.MarkItem = void 0;
        this.SetSpriteByPathAction = void 0;
        this.Icon = void 0;
        this.Title = void 0;
        this.AreaText = void 0;
        this.AreaIconItem = void 0;
        this.DescriptionText = void 0;
        this.p9t = void 0;
        this.TrackButtonItem = void 0;
        this.DownStateIcon = void 0;
        this.PanelProgressItem = void 0;
        this.PanelListLayout = void 0;
        this.DelButton = void 0;
        this.MapTipsActivateTipPanel = void 0;
        this.TakeAction = !1;
        this.c9m = !0
    }
    SetConfirmBtnItem(i)
    {

        this.p9t = i
    }
    SetConfirmBtnActive(i)
    {

        this.p9t.SetActive(i);
        this.c9m = i
    }
    GetIsConfirmBtnActive()
    {

        return this.p9t && this.c9m
    }
    SetConfirmBtnText(i, ...t)
    {

        void 0 !== i && this.p9t.TrySetLocalTextNew(i, ...t)
    }
    SetConfirmBtnEnableClick(i)
    {

        this.p9t.SetEnableClick(i)
    }
}
exports.WorldMapSecondaryUiContext = WorldMapSecondaryUiContext;
//# sourceMappingURL=WorldMapSecondaryUiContext.js.map
