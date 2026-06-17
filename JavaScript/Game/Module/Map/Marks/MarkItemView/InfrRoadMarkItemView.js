"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.InfrRoadMarkItemView = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigMarkItemView_1 = require("./ConfigMarkItemView");
class InfrRoadMarkItemView extends ConfigMarkItemView_1.ConfigMarkItemView
{

    constructor(e)
    {

        super(e);
        this.Arg = () =>
        {

            this.Holder.UpdateGamePlayState();
            this.MarkItemTopRightIconHandle.Update();
            this.MarkItemTopRightIconHandle.ApplyModified()
        }
    }
    RegisterEvents()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InfrastructureRoadDataUpdate; this.Arg)
    }
    UnRegisterEvents()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InfrastructureRoadDataUpdate; this.Arg)
    }
}
exports.InfrRoadMarkItemView = InfrRoadMarkItemView;
//# sourceMappingURL=InfrRoadMarkItemView.js.map
