"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MediumItemGridTagsComponent = void 0;
const UE = require("ue");
LguiUtil_1 = require("../../../Util/LguiUtil");
MediumItemGridComponent_1 = require("./MediumItemGridComponent");
class MediumItemGridTagsComponent extends MediumItemGridComponent_1.MediumItemGridComponent
{

    constructor()
    {

        super(...arguments);
        this.nUc = [];
        this.mQt = []
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UILayoutBase], [1, UE.UISprite]]
    }
    OnStart()
    {

        this.GetSprite(1)?.SetUIActive(!1)
    }
    GetResourceId()
    {

        return "UiItem_EnemyItemState"
    }
    OnRefresh(t)
    {

        var e = !!t?.length;
        this.SetActive(e), e && (this.mQt = t; this.kjc())
    }
    kjc()
    {

        for (let t = this.mQt.length; t < this.nUc.length; t++) this.nUc[t].SetUIActive(!1);
        this.mQt.forEach((t, e) =>
        {

            const i = this.Ojc(e);
            i.SetUIActive(!0);
            i.SetAlpha(0);
            this.SetSpriteAsync(t, i, !1).then(() =>
            {

                i.SetAlpha(1)
            })
        })
    }
    Ojc(t)
    {

        var e;
        return this.nUc[t] || (t = this.GetSprite(1); e = this.GetLayoutBase(0).RootUIComp; t = LguiUtil_1.LguiUtil.CopyItem(t, e); this.nUc.push(t), t)
    }
}
exports.MediumItemGridTagsComponent = MediumItemGridTagsComponent;
//# sourceMappingURL=MediumItemGridTagsComponent.js.map
