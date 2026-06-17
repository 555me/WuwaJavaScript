"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballItemGridView = void 0;
const PinballItemView_1 = require("./PinballItemView");
class PinballItemGridView extends PinballItemView_1.PinballItemView
{

    constructor()
    {

        super(...arguments);
        this.ScrollViewDelegate = void 0;
        this.GridIndex = 0;
        this.DisplayIndex = 0
    }
    Clear()
    {}
    OnSelected(e)
    {}
    OnDeselected(e)
    {}
    GetKey(e, t)
    {

        return this.GridIndex
    }
}
exports.PinballItemGridView = PinballItemGridView;
//# sourceMappingURL=PinballItemGridView.js.map
