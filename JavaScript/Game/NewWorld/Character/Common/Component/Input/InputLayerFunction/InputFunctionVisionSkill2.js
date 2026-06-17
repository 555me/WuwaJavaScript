"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.visionSkill2OnRelease = exports.visionSkill2OnPress = void 0;
const Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol"),
    Global_1 = require("../../../../../../Global"),
    PhantomUtil_1 = require("../../../../../../Module/Phantom/PhantomUtil"),
    BlackboardController_1 = require("../../../../../../World/Controller/BlackboardController"),
    InputDefine_1 = require("./InputDefine"),
    InputFunctionCommon_1 = require("./InputFunctionCommon");

function visionSkill2Function(n) {
    var o = Global_1.Global.BaseCharacter;
    if (o) {
        o = o.CharacterActorComponent?.Entity;
        if (o) {
            var i, t, e, l, r = o.GetComponent(221);
            if (r && r.Valid)
                if ((0, InputFunctionCommon_1.canResponseInput)(o)) return (0, InputFunctionCommon_1
                    .createInputCommandFromDataTable)(o.Id, 9, 1) || (r.HasTag(1427742187) ? (0,
                        InputFunctionCommon_1.hasEnoughEnergy)(o) ? (0, InputFunctionCommon_1
                        .createSkillCommand)(o, InputDefine_1.SKILL_ID_VISION_CONTROL) : void 0 : !r.HasTag(
                        1787013240) || (0, InputFunctionCommon_1.hasEnoughEnergy)(o) ? r.HasTag(-851544994) ? r
                    .HasTag(693080645) ? (0, InputFunctionCommon_1.createSkillCommand)(o, InputDefine_1
                        .SKILL_ID_VISION_ROGUE_2) : (0, InputFunctionCommon_1.createSkillCommand)(o,
                        InputDefine_1.SKILL_ID_VISION_ROGUE_1) : r.HasTag(-399460214) ? r.HasTag(133305204) ? (
                        0, InputFunctionCommon_1.createSkillCommand)(o, InputDefine_1
                        .SKILL_ID_VISION_ROGUE_LIN_REN_1) : (0, InputFunctionCommon_1.createSkillCommand)(o,
                        InputDefine_1.SKILL_ID_VISION_ROGUE_LIN_REN_2) : (l = o.GetComponent(48)) && (i = l
                        .GetVisionId()) && (e = PhantomUtil_1.PhantomUtil.GetVisionData(i)) && (t =
                        PhantomUtil_1.PhantomUtil.GetSummonedEntity(o, Protocol_1.Aki.Protocol.Summon.x3s
                            .Proto_ESummonTypeConcomitantVision))
                    ?.Valid && (!t.Entity.Active || 4 === e.类型) && ((t = e.空中能否释放) || !r.HasTag(40422668)) && (
                        e = PhantomUtil_1.PhantomUtil.GetEntityVisionSkillId(o.Id, i)) ? (l = l
                    .GetVisionLevel(), BlackboardController_1.BlackboardController.SetIntValueByEntity(o.Id,
                            "VisionLevel", l), BlackboardController_1.BlackboardController.SetIntValueByEntity(o
                            .Id, "VisionID", i), BlackboardController_1.BlackboardController
                        .SetIntValueByEntity(o.Id, "VisionAirSkill", Number(t)), BlackboardController_1
                        .BlackboardController.SetIntValueByEntity(o.Id, "VisionLink", Number(r.HasAnyTag([
                            1408042260, 64219164, -488074998, 41340438
                        ]))), (0, InputFunctionCommon_1.createSkillCommand)(o, e)) : void 0 : void 0)
        }
    }
}

function visionSkill2OnPress(n) {
    return visionSkill2Function(n)
}

function visionSkill2OnRelease(n) {}
exports.visionSkill2OnPress = visionSkill2OnPress, exports.visionSkill2OnRelease = visionSkill2OnRelease;
//# sourceMappingURL=InputFunctionVisionSkill2.js.map
