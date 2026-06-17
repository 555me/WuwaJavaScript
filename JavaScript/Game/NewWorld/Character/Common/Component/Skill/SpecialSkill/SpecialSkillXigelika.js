"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialSkillXigelika = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    Queue_1 = require("../../../../../../../Core/Container/Queue"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    SpecialSkillBase_1 = require("./SpecialSkillBase"),
    QUEUE_MAX_LENGTH = 2,
    BEAN_A = "A",
    BEAN_B = "B",
    FUDU_BUFF = 1412301005,
    SUDU_BUFF = 1412401001,
    AA = 1,
    BB = 2,
    AB = 3,
    resetTag = -1330261258,
    locTagA = [-1024251437, -1507283505, 2061268015, 1811296088],
    locTagB = [1776983819, 1539739062, -1024386384, 14710215],
    locUsedTagA = [146581603, 1138767107, -28863205, -1327297476],
    locUsedTagB = [237349685, 1007378404, 382975799, 227367423];
class SpecialSkillXigelika extends SpecialSkillBase_1.SpecialSkillBase {
    constructor() {
        super(...arguments), this.kBC = new Queue_1.Queue, this.qBC = !1, this.OBC = !1, this.Jh = void 0, this
            .Xte = void 0, this.m1t = void 0, this.Jze = () => {
                this.ResetBean()
            }, this.lne = (i, t) => {
                t && this.ResetBean()
            }
    }
    OnStart() {
        this.Jh = this.SpecialSkillComponent.Entity, this.Xte = this.Jh.GetComponent(209), this.m1t = this.Jh
            .GetComponent(206), EventSystem_1.EventSystem.AddWithTarget(this.Jh, EventDefine_1.EEventName
                .CharOnRoleDeadTargetSelf, this.Jze), this.Xte?.ListenForTagAddOrRemove(resetTag, this.lne)
    }
    OnDisable() {}
    AddBean(i) {
        var t;
        return this.OBC ? 0 : i !== BEAN_A && i !== BEAN_B ? (Log_1.Log.CheckError() && Log_1.Log.Error(
            "Battle", 35, "[SpecialSkillXigelika]印记名字错误", ["Name", i]), 0) : (t = this.kBC.Size, this.GBC(
            i), Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 35, "[SpecialSkillXigelika]普通加印记", ["印记",
                i
            ]), this.Xte?.HasTag(1840708227) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 35,
                "[SpecialSkillXigelika]复读加印记", ["印记", i]), this.GBC(i), this.m1t?.RemoveBuff(FUDU_BUFF,
                -1, "Xigelika复读消耗")) : this.Xte?.HasTag(541004825) && (i = i === BEAN_A ? BEAN_B : BEAN_A,
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 35, "[SpecialSkillXigelika]速读加印记", ["印记",
                    i
                ]), this.GBC(i), this.m1t?.RemoveBuff(SUDU_BUFF, -1, "Xigelika速读消耗")), this.FBC(), this.kBC
            .Size - t)
    }
    GBC(i) {
        this.kBC.Size === QUEUE_MAX_LENGTH && this.kBC.Pop(), this.kBC.Push(i)
    }
    GetBeanResultant() {
        let i = 0;
        return i = this.Xte?.HasAllTag([locTagA[0], locTagA[1]]) || this.Xte?.HasAllTag([locTagA[2], locTagA[
            3]]) ? AA : this.Xte?.HasAllTag([locTagB[0], locTagB[1]]) || this.Xte?.HasAllTag([locTagB[2],
            locTagB[3]
        ]) ? BB : AB, Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 35, "[SpecialSkillXigelika]印记组合结果",
            ["结果", i]), i
    }
    ConsumeBean() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 35, "[SpecialSkillXigelika]消耗印记");
        for (const i of locTagA) this.Xte?.HasTag(i) && this.Xte?.RemoveTag(i);
        for (const s of locTagB) this.Xte?.HasTag(s) && this.Xte?.RemoveTag(s);
        var t = this.qBC ? QUEUE_MAX_LENGTH : 0;
        for (let i = 0; i < QUEUE_MAX_LENGTH; i++) {
            var e = (this.kBC.Get(i) === BEAN_A ? locUsedTagA : locUsedTagB)[i + t];
            this.Xte?.HasTag(e) || this.Xte?.AddTag(e)
        }
        this.kBC.Clear(), this.qBC && (this.OBC = !0), this.qBC = !0
    }
    FBC() {
        var t = this.qBC ? QUEUE_MAX_LENGTH : 0;
        for (let i = 0; i < this.kBC.Size; i++) {
            var e = this.kBC.Get(i),
                s = (e === BEAN_A ? locTagA : locTagB)[i + t],
                e = (e === BEAN_A ? locTagB : locTagA)[i + t];
            this.Xte?.HasTag(e) && this.Xte?.RemoveTag(e), this.Xte?.HasTag(s) || this.Xte?.AddTag(s)
        }
    }
    ResetBean() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 35, "[SpecialSkillXigelika]重置印记");
        for (const i of locTagA) this.Xte?.HasTag(i) && this.Xte?.RemoveTag(i);
        for (const t of locTagB) this.Xte?.HasTag(t) && this.Xte?.RemoveTag(t);
        for (const e of locUsedTagA) this.Xte?.HasTag(e) && this.Xte?.RemoveTag(e);
        for (const s of locUsedTagB) this.Xte?.HasTag(s) && this.Xte?.RemoveTag(s);
        this.kBC.Clear(), this.OBC = !1, this.qBC = !1
    }
}
exports.SpecialSkillXigelika = SpecialSkillXigelika;
//# sourceMappingURL=SpecialSkillXigelika.js.map
