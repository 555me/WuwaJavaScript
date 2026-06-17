"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballRoleSelectGridItem = void 0;
const UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask");
PinballItemGridView_1 = require("../Item/PinballItemGridView");
class PinballRoleSelectGridItem extends PinballItemGridView_1.PinballItemGridView
{

    constructor()
    {

        super(...arguments);
        this.GridData = void 0
    }
    async RefreshAsync(e, i, s)
    {

        this.GridData = e;
        this.RefreshSelectedState(!1), await this.Apply(e.ItemData)
    }
    Refresh(e, i, s)
    {

        var t = new UiAsyncTask_1.UiAsyncTask("PinballRoleSelectGridItem.Refresh", async () =>
        {

            await this.RefreshAsync(e, i, s)
        });
        this.RunAsyncTask(t)
    }
    RefreshSelectedState(e)
    {

        var i = this.GridData.IsSelected ? 1 : 0;
        this.GetItemToggle()?.SetToggleState(i, !1, !1, e)
    }
}
exports.PinballRoleSelectGridItem = PinballRoleSelectGridItem;
//# sourceMappingURL=PinballRoleSelectGridItem.js.map
