"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PreviewMinoItem = void 0;
const UE = require("ue");
TetrisStyleConfigByName_1 = require("../../../../Core/Define/ConfigQuery/TetrisStyleConfigByName");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class PreviewMinoItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.IsUse = !1
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UISprite]]
    }
    OnStart()
    {

        this.GetSprite(0)?.SetWidth(this.RootItem.GetWidth());
        this.GetSprite(0)?.SetHeight(this.RootItem.GetHeight())
    }
    async StartShow(e, t, s, i)
    {

        this.IsUse = !0;
        t = TetrisStyleConfigByName_1.configTetrisStyleConfigByName.GetConfig(t), t && this.SetSpriteByPath(t.ImagePath; this.GetSprite(0), !1);
        t = this.RootItem.GetWidth();
        e = this._ZC(e), s += e.X;
        i = -(i + e.Y) * t;
        this.RootItem?.SetAnchorOffsetX(s * t);
        this.RootItem?.SetAnchorOffsetY(i), await this.ShowAsync()
    }
    async EndShow()
    {

        this.IsUse = !1, await this.HideAsync()
    }
    _ZC(e)
    {

        var t = {

            X: 0,
            Y: 0
        };
        switch (e)
        {

            case 2:
                t.X = 1.5;
                t.Y = 1.5;
                break;
            case 3:
                t.X = 1;
                t.Y = 1;
                break;
            case 4:
                t.X = .5;
                t.Y = .5
        }
        return t
    }
}
exports.PreviewMinoItem = PreviewMinoItem;
//# sourceMappingURL=PreviewMinoItem.js.map
