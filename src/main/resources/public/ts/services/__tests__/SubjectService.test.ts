// trick to fake "mock" entcore ng class in order to use service
jest.mock('entcore', () => ({
    ng: {service: jest.fn()}
}));

jest.mock('entcore-toolkit', () => Object.assign({}, (jest as any).requireActual('entcore-toolkit'), {
    http: {get: jest.fn(), post: jest.fn(), put: jest.fn(), delete: jest.fn(), postFile: jest.fn(), putFile: jest.fn()}
}));

import {http} from 'entcore-toolkit';
import {mockHttpResponse} from '../../test-utils/httpMock';
import {subjectService} from "../SubjectService";
import {Subject} from "../../model";

describe('subjectService',  () => {
    // Await the service so that the assertion is checked: the previous version called done()
    // synchronously and only produced an unhandled rejection (fatal since node 15).
    it('should call getTimetableSubjects service first', async () => {
        const structureId: string = '111';
        const data = [{id: 'subjectId', name: 'subjectName'}];
        (http.get as jest.Mock).mockResolvedValueOnce(mockHttpResponse(data, {url: `/diary/timetableSubjects/${structureId}`}));
        const response: Subject[] = await subjectService.getTimetableSubjects(structureId);
        expect(response.map((subject: Subject) => ({id: subject.id, label: subject.label})))
            .toEqual([{id: 'subjectId', label: 'subjectName'}]);
    });
});