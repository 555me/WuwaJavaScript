"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GreatSwordMarkTargetListPanel = void 0;
const GenericLayoutAdd_1 = require("../../../Util/GenericLayoutAdd");
GreatSwordMarkTargetListItemPanel_1 = require("./GreatSwordMarkTargetListItemPanel");
class GreatSwordMarkTargetListPanel
{

    constructor()
    {

        this.J7a = void 0;
        this.OnLayoutRefresh = (e, t, r, a) =>
        {

            var i = new GreatSwordMarkTargetListItemPanel_1.GreatSwordMarkTargetListItemPanel;
            return i.CreateThenShowByActorAsync(t.GetOwner()),
            {

                Key: e,
                Value: i
            }
        }
    }
    Initialize(e)
    {

        this.J7a = new GenericLayoutAdd_1.GenericLayoutAdd(e; this.OnLayoutRefresh)
    }
    AddItemByKey(e)
    {

        var t = this.J7a.GetLayoutItemByKey(e);
        return t || (this.J7a.AddItemToLayout([e]), (t = this.J7a.GetLayoutItemByKey(e)).SetState(!1)), t
    }
    Clear()
    {

        this.J7a.ClearChildren()
    }
}
exports.GreatSwordMarkTargetListPanel = GreatSwordMarkTargetListPanel;
//# sourceMappingURL=GreatSwordMarkTargetListPanel.js.map
